import wave
import math
import random
import struct

sample_rate = 44100
duration = 10  # 10 seconds loop
num_samples = sample_rate * duration
volume = 24000  # Safe volume

# 1. Binaural Alpha (10Hz focus beat with low-frequency carrier hum of 130Hz)
# 130Hz (left) and 140Hz (right). This sounds like a deep, warm spaceship cabin hum.
# Much more soothing for ADHD than 200/240Hz which sounds like buzzing.
wav_file = wave.open('src/assets/binaural.wav', 'w')
wav_file.setnchannels(2)
wav_file.setsampwidth(2)
wav_file.setframerate(sample_rate)

for i in range(num_samples):
    t = float(i) / sample_rate
    # Low frequency carrier tones
    left_val = int(volume * 0.7 * math.sin(2.0 * math.pi * 130.0 * t))
    right_val = int(volume * 0.7 * math.sin(2.0 * math.pi * 140.0 * t))
    
    # Add a very soft, slow amplitude modulation (0.2Hz) to make it organic
    mod = 0.8 + 0.2 * math.sin(2.0 * math.pi * 0.2 * t)
    left_val = int(left_val * mod)
    right_val = int(right_val * mod)
    
    data = struct.pack('<hh', left_val, right_val)
    wav_file.writeframesraw(data)
wav_file.close()
print("Generated soothing alpha binaural beat.")

# 2. Deep Brownian Noise (The gold standard for ADHD focus - warm, low-frequency rumble like a waterfall)
wav_file = wave.open('src/assets/brown_noise.wav', 'w')
wav_file.setnchannels(2)
wav_file.setsampwidth(2)
wav_file.setframerate(sample_rate)

last_val = 0.0
for i in range(num_samples):
    white = random.uniform(-1.0, 1.0)
    # Leaky integration to simulate 1/f^2 (Brownian) noise
    out = (last_val + (0.02 * white)) / 1.018
    last_val = out
    
    # Scale and clip
    val = int(out * volume * 3.5)
    if val > 32767: val = 32767
    if val < -32768: val = -32768
    
    data = struct.pack('<hh', val, val)
    wav_file.writeframesraw(data)
wav_file.close()
print("Generated warm brown noise.")

# 3. Simulated Rain / Pink Noise (1/f spectral slope, modulated for rain-like waves)
wav_file = wave.open('src/assets/white_noise.wav', 'w') # Keep filename same to avoid import changes
wav_file.setnchannels(2)
wav_file.setsampwidth(2)
wav_file.setframerate(sample_rate)

# Simple pink noise approximation (Voss-McCartney algorithm or filtered white noise)
# We will use a multi-pole low-pass filter on white noise to get pink noise.
b0, b1, b2, b3, b4, b5, b6 = 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0
for i in range(num_samples):
    t = float(i) / sample_rate
    white = random.uniform(-1.0, 1.0)
    
    # Pink noise filter coefficients approximation
    b0 = 0.99886 * b0 + white * 0.0555179
    b1 = 0.99332 * b1 + white * 0.0750759
    b2 = 0.96900 * b2 + white * 0.1538520
    b3 = 0.86650 * b3 + white * 0.3104856
    b4 = 0.55000 * b4 + white * 0.5329522
    b5 = -0.7616 * b5 - white * 0.0168980
    pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362
    b6 = white * 0.115926
    
    # Modulate amplitude with slow wave to sound like rain/wind gusts (0.15Hz)
    rain_envelope = 0.7 + 0.3 * math.sin(2.0 * math.pi * 0.15 * t)
    
    val = int(pink * volume * 0.25 * rain_envelope)
    if val > 32767: val = 32767
    if val < -32768: val = -32768
    
    # Add a tiny bit of stereo field by offsetting slightly
    data = struct.pack('<hh', val, val)
    wav_file.writeframesraw(data)
wav_file.close()
print("Generated simulated rain/pink noise.")
