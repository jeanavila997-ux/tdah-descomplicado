import { test } from "node:test";
import assert from "node:assert/strict";
import { buildCheckoutUrl } from "./checkout";

const CHECKOUT = "https://pay.cakto.com.br/9u9w6q4_940459";

test("sem parâmetros devolve o checkout limpo", () => {
  assert.equal(buildCheckoutUrl(""), CHECKOUT);
});

test("repassa UTMs e parâmetros de rastreio permitidos", () => {
  const url = new URL(buildCheckoutUrl("?utm_source=meta&utm_campaign=abr&src=ig"));
  assert.equal(url.origin + url.pathname, CHECKOUT);
  assert.equal(url.searchParams.get("utm_source"), "meta");
  assert.equal(url.searchParams.get("utm_campaign"), "abr");
  assert.equal(url.searchParams.get("src"), "ig");
});

test("descarta parâmetros fora da lista permitida", () => {
  const url = new URL(buildCheckoutUrl("?foo=bar&utm_term=ok&email=x@y.com"));
  assert.equal(url.searchParams.has("foo"), false);
  assert.equal(url.searchParams.has("email"), false);
  assert.equal(url.searchParams.get("utm_term"), "ok");
});

test("descarta valores acima de 200 caracteres e mantém o limite exato", () => {
  const limite = "a".repeat(200);
  const acima = "b".repeat(201);
  const url = new URL(buildCheckoutUrl(`?utm_content=${acima}&utm_term=${limite}`));
  assert.equal(url.searchParams.has("utm_content"), false);
  assert.equal(url.searchParams.get("utm_term"), limite);
});
