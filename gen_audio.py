import wave
import math
import struct

sample_rate = 44100
duration = 10  # seconds
num_samples = sample_rate * duration

left_freq = 200.0
right_freq = 240.0 # 40Hz difference (Binaural Beat)

# To make it more soothing, add a carrier frequency
# Actually, just the pure tones.
# Let's add a soft modulation to make it less harsh.
volume = 32000 # Max is 32767

wav_file = wave.open('src/assets/binaural.wav', 'w')
wav_file.setnchannels(2) # Stereo
wav_file.setsampwidth(2) # 2 bytes per sample
wav_file.setframerate(sample_rate)

for i in range(num_samples):
    t = float(i) / sample_rate
    
    # Left channel
    left_sample = int(volume * math.sin(2.0 * math.pi * left_freq * t))
    # Right channel
    right_sample = int(volume * math.sin(2.0 * math.pi * right_freq * t))
    
    # Pack as short integers
    data = struct.pack('<hh', left_sample, right_sample)
    wav_file.writeframesraw(data)

wav_file.close()
print("Audio generated at src/assets/binaural.wav")
