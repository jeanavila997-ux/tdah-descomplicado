import wave
import random
import struct

sample_rate = 44100
duration = 10
num_samples = sample_rate * duration

volume = 32000

# Generate Brown Noise (integration of white noise)
wav_file = wave.open('src/assets/brown_noise.wav', 'w')
wav_file.setnchannels(2)
wav_file.setsampwidth(2)
wav_file.setframerate(sample_rate)

last_out = 0.0
for i in range(num_samples):
    white = random.uniform(-1.0, 1.0)
    # Leaky integration to prevent drift
    out = (last_out + (0.02 * white)) / 1.02
    last_out = out
    
    # Scale to 16-bit
    val = int(out * volume * 2.5) # Boost a bit
    if val > 32767: val = 32767
    if val < -32768: val = -32768
    
    data = struct.pack('<hh', val, val)
    wav_file.writeframesraw(data)

wav_file.close()
print("Generated brown_noise.wav")

# Generate White Noise
wav_file = wave.open('src/assets/white_noise.wav', 'w')
wav_file.setnchannels(2)
wav_file.setsampwidth(2)
wav_file.setframerate(sample_rate)

for i in range(num_samples):
    val = int(random.uniform(-1.0, 1.0) * volume * 0.3) # lower volume for white noise
    data = struct.pack('<hh', val, val)
    wav_file.writeframesraw(data)

wav_file.close()
print("Generated white_noise.wav")
