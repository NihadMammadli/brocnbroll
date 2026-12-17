import cv2,numpy as np
from PIL import Image,ImageOps,ImageDraw,ImageFilter
import pillow_heif; pillow_heif.register_heif_opener()
S='.work/'; O='media/masters/'
R='media/originals/photos/'
# mural: remove the acrylic plate's lower edge, keep alpha
m=cv2.imread(S+'door/mural.png',cv2.IMREAD_UNCHANGED); k=np.zeros(m.shape[:2],'u1'); cv2.line(k,(205,2543),(720,2543),255,13); cv2.line(k,(209,1600),(209,2543),255,7)
bgr=cv2.inpaint(m[...,:3].copy(),k,5,cv2.INPAINT_TELEA); cv2.imwrite(O+'textures/door-roses.png',np.dstack([bgr,m[...,3]]))
# boards: one seamless tile of the bare door
leaf=cv2.imread(S+'door/leaf.png'); P=leaf[2650:3650,1010:1485].astype('f4'); hp=P-cv2.GaussianBlur(P,(0,0),60); prof=np.median(hp,0,keepdims=True); n=np.clip(hp-prof,-5,5)
t=np.concatenate([prof+n,prof+n[::-1]],0); base=np.float32([37,21,92]); cv2.imwrite(O+'textures/door-boards.png',np.clip(base+t,0,255).astype('u1'))
# room + depth
for a,b in (('8135.png','photos/flower-wall.jpg'),('8135-depth.png','photos/flower-wall-depth.png')): Image.open(S+'room/'+a).convert('L' if 'depth' in a else 'RGB').save(O+b,quality=95)
def poly(im,pts,keep=True,feather=2):
    k=Image.new('L',im.size,0 if keep else 255); ImageDraw.Draw(k).polygon([(x*im.width,y*im.height) for x,y in pts],fill=255 if keep else 0); k=k.filter(ImageFilter.GaussianBlur(feather)); im.putalpha(Image.fromarray((np.asarray(im.getchannel('A')).astype('f4')*np.asarray(k)/255).astype('u1'))); return im
def lev(im,lo,hi):
    a=np.asarray(im.getchannel('A')).astype('f4'); im.putalpha(Image.fromarray((np.clip((a-lo)/(hi-lo),0,1)*255).astype('u1'))); return im
def save(im,n): im=im.crop(im.getchannel('A').point(lambda v:255 if v>12 else 0).getbbox()); im.save(O+'cutouts/'+n+'.png'); print(n,im.size)
c=lambda n:Image.open(S+f'cut/{n}.png')
save(lev(c('goat'),70,170),'goat'); save(lev(c('chandelier'),40,190),'chandelier'); save(lev(c('squirrel'),60,200),'squirrel'); save(lev(c('burgerpan'),70,200),'burger-pan')
l=c('lamp'); l=poly(l,[(0,0),(1,0),(1,.47),(.80,.48),(.68,.56),(.66,.80),(.72,.93),(.68,.97),(.06,.97),(.10,.90),(.22,.86),(.20,.60),(.16,.48),(0,.47)]); save(lev(l,50,190),'lamp')
save(lev(c('stew2'),40,140),'stew')
r=c('ribs'); r=poly(r,[(0,0),(.66,0),(.70,.28),(.92,.30),(.92,.50),(.90,.67),(.70,.84),(.50,.83),(.30,.98),(0,.98)]); save(lev(r,110,215),'ribs')
k=lev(c('clock'),60,200); w,h=k.size; cut=int(h*.772)
b=k.crop((0,0,w,cut)); b.save(O+'cutouts/clock.png'); q=k.crop((440,cut-30,660,h)); q.save(O+'cutouts/clock-weight.png'); print('clock',b.size,'weight',q.size,'at x',440/w)
for i,n in {'2-0':'black-angus-tennessee','2-1':'ardennes','2-2':'chilli','2-3':'roquefort','2-4':'smash','3-0':'cheesy-melt','3-1':'chicken-avocado','3-2':'fish-burger','3-3':'pulled-pork','3-4':'veggie'}.items():
    im=Image.open(S+f'food/x{i}.png'); im=im if im.width>500 else im.resize((im.width*2,im.height*2),Image.LANCZOS); im.save(O+f'burgers/{n}.png')
for i,n in enumerate(['vegan-mayonnaise','sriracha-mayo','sriracha','burger-sauce','blue-cheese','tartare','barbecue','truffle-mayonnaise','ketchup','mayonnaise']): Image.open(S+f'food/x6-{i}.png').save(O+f'sauces/{n}.png')
for n,f in {'street':'exterior/front-door-8242.heic','fireplace':'lounge/fireplace-and-lamp-8220-edited.heic','dining-room':'interior/dining-room-cabinet-8107-edited.heic','bar':'interior/dining-room-from-bar-8180.heic','armchair':'lounge/leather-armchair-8164-edited.heic','glass-roof':'details/hanging-plants-8224.heic','sofa':'interior/sofa-and-tables-8630.heic','lamp':'details/table-lamp-7919-edited.heic','wallpaper':'details/wallpaper-flowers-7904.heic','fire-table':'interior/table-by-fireplace-8631.heic'}.items():
    im=ImageOps.exif_transpose(Image.open(R+f)).convert('RGB'); im.thumbnail((2400,3200),Image.LANCZOS); im.save(O+f'photos/{n}.jpg',quality=93)
