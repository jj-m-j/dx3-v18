import cv2 as cv,numpy as np,time,json
from pathlib import Path as P
cv.setNumThreads(1);cv.ocl.setUseOpenCL(False)
t=time.time();out=P('render/plates17');out.mkdir(exist_ok=True)
y,x=np.indices((1080,1920),dtype=np.float32)
flow=cv.DISOpticalFlow_create(cv.DISOPTICAL_FLOW_PRESET_MEDIUM)
log={}
for tag,root,count in [('front','film/assets/seq/front',23),('court','film/assets/seq/court',15),('avenue','media/avenue',15),('square','film/assets/seq/square',30),('through','film/assets/seq/through',53),('field','media/field',23)]:
 src=P(root);dst=out/tag;dst.mkdir(exist_ok=True);data=[]
 def load(i):
  a=cv.imread(str(src/f'f_{i:03}.jpg'));assert a is not None
  if a.shape!=(1080,1920,3):a=cv.resize(a,(1920,1080),interpolation=cv.INTER_LANCZOS4)
  return a,cv.resize(cv.cvtColor(a,cv.COLOR_BGR2GRAY),(960,540),interpolation=cv.INTER_AREA)
 a,g=load(1)
 for i in range(1,count+1):
  b,k=load(i+1);target=dst/f'f_{i:03}.jpg'
  if target.exists():a,g=b,k;continue
  pt=cv.goodFeaturesToTrack(g,380,.012,13);p2,mask,e=cv.calcOpticalFlowPyrLK(g,k,pt,None,winSize=(23,23),maxLevel=3);ok=mask.ravel()==1;pa=pt[ok].reshape(-1,2)*2;pb=p2[ok].reshape(-1,2)*2
  mat,fg=cv.estimateAffinePartial2D(pa,pb,ransacReprojThreshold=1.6);assert mat is not None,tag
  err=np.linalg.norm(pa@mat[:,:2].T+mat[:,2]-pb,axis=1);dis=float(np.median(np.linalg.norm(pa-pb,axis=1)));data.append([i,round(dis,3),round(float(np.median(err)),3)])
  if tag=='field' or np.median(err)>.62:
   f=flow.calc(g,k,None);r=flow.calc(k,g,None)
   def warp(img,d):
    xx,yy=cv.split(cv.resize(d,(1920,1080),interpolation=cv.INTER_LINEAR));return cv.remap(img,x-xx,y-yy,cv.INTER_CUBIC,borderMode=cv.BORDER_REFLECT101)
   left=warp(a,f);right=warp(b,r)
  else:
   half=(mat+np.eye(2,3))*.5
   left=cv.warpAffine(a,half,(1920,1080),flags=cv.INTER_CUBIC,borderMode=cv.BORDER_REFLECT101)
   right=cv.warpAffine(b,half@np.vstack([cv.invertAffineTransform(mat),[0,0,1]]),(1920,1080),flags=cv.INTER_CUBIC,borderMode=cv.BORDER_REFLECT101)
  val=cv.addWeighted(left,.5,right,.5,0);assert cv.imwrite(str(target),val,[cv.IMWRITE_JPEG_QUALITY,98]);a,g=b,k
 log[tag]=data;print(tag,count,'midpoints',data[:2],round(time.time()-t,2),flush=True)
P('tests/interp17.json').write_text(json.dumps(log));print('PLATES READY',flush=True)
