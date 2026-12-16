import cv2,numpy as np,sys
S=sys.argv[1]+'/door/'
im=cv2.imread(S+'IMG_8235.png')
src=np.float32([[214,856],[1697,934],[1697,4866],[201,4938]]); W,H=1500,4000
M=cv2.getPerspectiveTransform(src,np.float32([[0,0],[W,0],[W,H],[0,H]]))
f=cv2.warpPerspective(im,M,(W,H),flags=cv2.INTER_LANCZOS4)
cv2.imwrite(S+'leaf.png',f)
cv2.imwrite(S+'leaf_t.jpg',cv2.resize(f,(600,1600),interpolation=cv2.INTER_AREA),[1,88])
c=f[1150:2300,700:1500]; cv2.imwrite(S+'leaf_plaque.jpg',c,[1,88])
