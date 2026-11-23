import os
from PIL import Image

public_dir = os.path.abspath('public')
app_dir = os.path.abspath('app')

p16 = Image.open(os.path.join(public_dir, 'favicon-16x16.png'))
p32 = Image.open(os.path.join(public_dir, 'favicon-32x32.png'))
p48 = Image.open(os.path.join(public_dir, 'favicon-48x48.png'))

ico_public = os.path.join(public_dir, 'favicon.ico')
ico_app = os.path.join(app_dir, 'favicon.ico')

# Save multi-size favicon.ico in both public/ and app/
p48.save(ico_public, format='ICO', sizes=[(16, 16), (32, 32), (48, 48)])
p48.save(ico_app, format='ICO', sizes=[(16, 16), (32, 32), (48, 48)])

print('✓ Successfully generated multi-resolution favicon.ico in public/ and app/')
