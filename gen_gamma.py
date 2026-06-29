import wave
import math
import struct

sample_rate = 44100
duration = 10  # 10 seconds loop
num_samples = sample_rate * duration
volume = 24000  # Safe volume

# 40Hz Gama Binaural Beat (130Hz left, 170Hz right)
# This keeps the carrier hum relatively low and soothing compared to higher tones,
# but still creates the 40Hz difference frequency for Gama brainwave stimulation.
wav_file = wave.open('src/assets/gamma_40hz.wav', 'w')
wav_file.setnchannels(2)
wav_file.setsampwidth(2)
wav_file.setframerate(sample_rate)

for i in range(num_samples):
    t = float(i) / sample_rate
    left_val = int(volume * 0.7 * math.sin(2.0 * math.pi * 130.0 * t))
    right_val = int(volume * 0.7 * math.sin(2.0 * math.pi * 170.0 * t))
    
    # Add minor slow amplitude modulation to make it organic
    mod = 0.85 + 0.15 * math.sin(2.0 * math.pi * 0.25 * t)
    left_val = int(left_val * mod)
    right_val = int(right_val * mod)
    
    data = struct.pack('<hh', left_val, right_val)
    wav_file.writeframesraw(data)
wav_file.close()
print("Generated Gamma 40Hz Binaural Beat.")
