import json,ctypes as ct,os,time,math,sys
from pathlib import Path as P
from functools import lru_cache
import cv2 as cv,numpy as np
cv.setNumThreads(1);cv.ocl.setUseOpenCL(False)
t0=time.time();fn=ct.CDLL(str(P('render/motion.so').resolve())).expose
fn.argtypes=[ct.c_void_p]*3+[ct.c_int,ct.c_int,ct.c_float,ct.c_float];fn.restype=ct.c_long
half=P('render/final60');final=P('render/finalMB');conv=P('render/expose');conv.mkdir(exist_ok=True)
def file(i):return f'f_{i:05d}.jpg'
def original(i):return half/file(i)
assert len(list(half.glob('f_*.jpg')))==2330
xv=json.load(open('tests/input12.json'))['ring'];zm=json.load(open('tests/profile.json'))['zoom'];lens=json.load(open('tests/input11.json'))['lens'];b0=json.load(open('tests/v16motion.json'))['delta']
# shot ids; never estimate across a cut, newly typed glyph or news card.
cuts={2*f for f in [0,8,23,38,53,83,86,90,94,98,101,105,109,113,116,120,124,128,131,135,139,142,189,196,204,211,502,681,891,906,921,936,951,966,981,1001,1002,1008,1031,1056,1080,1104,1165]}
H,W=270,480;Y,X=np.mgrid[0:H,0:W].astype(np.float32);X=X*4+1.5;Y=Y*4+1.5
mover=cv.DISOpticalFlow_create(cv.DISOPTICAL_FLOW_PRESET_FAST);mover.setFinestScale(1);mover.setGradientDescentIterations(12);mover.setVariationalRefinementIterations(1)
@lru_cache(maxsize=7)
def gray(i):
 a=cv.imread(str(original(i)),cv.IMREAD_REDUCED_GRAYSCALE_4);assert a is not None,(i,original(i));return a
@lru_cache(maxsize=4)
def vectors(i):
 a=gray(i);b=gray(i+1);m=mover.calc(a,b,None);return cv.GaussianBlur(m,(7,7),1.25)*4

def smooth(f,a,b):
 u=max(0.,min(1.,(f-a)/(b-a)));return u*u*(3-2*u)
def row(a,f):return float(np.interp(f,np.arange(len(a)),a))
def pair(x,y):return np.stack(np.broadcast_arrays(x,y),axis=-1).astype('float32')
def zoom17(x,y,v):return pair((X-x)*v,(Y-y)*v)
def deriv(fun,f):return (fun(f+.25)-fun(f-.25))
def gate(a):return np.clip(a,0,1)
def model(i):
 t=i*.5
 if 989.5<=t<=1000.5:return None,'57-sample-canvas',0,0
 if 83<=t<142 or 163.5<=t<=178 or 1001<=t<1018 or 1047<=t<1080 or 1138<=t:return None,'hold/type',0,0
 if i in cuts or (i+1 in cuts and t>82):return None,'cut',0,0
 if t<83 and 2*t+1 in cuts:return None,'cut',0,0
 if max(b0[int(t)],b0[min(1164,int(t)+1)])<.28:return None,'still',0,0
 if 502.0<t<541.25:
  def pose(f):
   a=smooth(f,501,541);return np.array([820+934*a,540-84*a,(1360/312)*(1-a)+a-.015*smooth(f,541,557)])
  cx,cy,k=pose(t);dx,dy,dk=deriv(pose,t);return pair(dx+(X-cx)*dk/k,dy+(Y-cy)*dk/k),'photo-wall',.964,86
 if 681<t<=801:
  def offset(f):
   if f<793:
    m=min(6,max(0,math.floor((f-681)/15)));return m+smooth(f,681+15*m+8.445,696+15*m)
   return 7+float(np.interp(f,[796,797,798,799,800,801],[0,.168,.485,.723,.899,1]))
  v=deriv(offset,t);vx=-620*v
  if abs(vx)>1.65:
   # Keep static chapter, section numbers and timeline clean, guard edges using temporal activity.
   a=cv.absdiff(gray(i-1),gray(i+1));b=cv.absdiff(gray(i),gray(i+1));a=cv.max(a,b)
   mask=gate((cv.GaussianBlur(cv.dilate(a,np.ones((9,9),np.uint8)).astype('float32'),(15,15),3.2)-3)/21)
   mask*=gate((Y-162)/87)*gate((981-Y)/81)
   return pair(vx*mask*(1-.00011*(X-960)),17.32*v*mask),'history-pan',.985,90
 if 803<=t<819:
  def pose(f):return np.array([np.interp(f,range(796,826),[lens[str(n)][j] for n in range(796,826)]) for j in (0,1)])
  k,y=pose(t);dk,dy=deriv(pose,t);return pair((X-960)*dk/k,dy+(Y-y)*dk/k),'push',.94,58
 if 891<t<981:
  age=(t-891)%15
  def building(f):
   lift=1-smooth(f,0,5);z=(1+1.12*row(zm,t+f-age))*(1-.227*lift+.034*f/(15));return np.array([z,904-32*lift,190-20*lift])
  z,y,ly=building(age);dz,dy,dly=deriv(building,age);db=1.12*deriv(lambda f:row(zm,f),t)/(1+1.12*row(zm,t));g=gate((Y-294)/76);v=pair((X-960)*(g*dz/z+(1-g)*db),g*(dy+(Y-y)*dz/z)+(1-g)*(dly+(Y-ly)*db));return v,'college',.88,36
 if 1018<=t<1026:
  # The nearest mask expands about the fly-through origin. Use the actual perspective.
  def mag(f):
   q=min(1,max(0,(f-1017.6)/7.8));return 1/max(.035,1-(70+1080*q**3)/persp)
  scale=deriv(mag,t)/mag(t);v=zoom17(*focus,scale)
  # Shade only the moving boundaries. Architectural detail is behind the moving mask.
  a=gray(i);_,m=cv.threshold(a,21,255,cv.THRESH_BINARY);edge=cv.morphologyEx(m,cv.MORPH_GRADIENT,np.ones((9,9),np.uint8));g=cv.GaussianBlur(edge,(11,11),2.6).astype('float32')/255
  return v*g[:,:,None],'through',.96,86
 if t>=1026 and t<=1056:return None,'landing',0,0
 if t>=1104 and t<1138:
  def endscale(f):return 1+.12*(1-min(1,max(0,(f-1103.01)/61.99)))**2
  return zoom17(960,540,deriv(endscale,t)/endscale(t)),'tail',.72,5
 flow=.5*(vectors(i-1)+vectors(i));amt=.91;cap=38;kind='field'
 if 311<t<389:amt=.75;cap=21;kind='stars'
 elif 1080<t<1104:amt=.89;cap=11;kind='field-photo'
 elif 617<t<637:amt=.95;cap=55;kind='iris'
 elif 380<t<501:amt=.84;cap=30;kind='cursor'
 elif 981<=t<989.5:amt=.86;cap=26;kind='coda'
 return flow,kind,amt,cap
settings=json.load(open('tests/camera17.json'));focus=settings['focus'];persp=float(settings['persp']);print('camera',settings,flush=True)

from scipy.interpolate import PchipInterpolator
cues=json.load(open('tests/cues.json'));curve=PchipInterpolator(np.arange(83,dtype=float),np.column_stack((xv,json.load(open('tests/angle.json')))),axis=0);preview=[]
# Track the visible motion of the *new* opening plates. Estimate the full-res similarity transform.
@lru_cache(maxsize=5)
def backgray(i):return cv.imread(str(P('render/panels')/file(i) if i>=16 else original(i)),cv.IMREAD_REDUCED_GRAYSCALE_4)
@lru_cache(maxsize=5)
def vec(i):
 a,b=backgray(i),backgray(i+1);p=cv.goodFeaturesToTrack(a,256,.012,10);q,ok,e=cv.calcOpticalFlowPyrLK(a,b,p,None,winSize=(19,19),maxLevel=3);sel=ok.ravel()==1;pa=p[sel].reshape(-1,2)*4+1.5;pb=q[sel].reshape(-1,2)*4+1.5;mat,_=cv.estimateAffinePartial2D(pa,pb,ransacReprojThreshold=1.65);assert mat is not None;return mat-np.eye(2,3)

def opening(i):
 f=i/2;cue=cues[i];track=[]
 if i>0 and cues[i-1]['shot']==cue['shot']:track.append(vec(i-1))
 if i<165 and cues[i+1]['shot']==cue['shot']:track.append(vec(i))
 r=np.mean(track,axis=0);flow=pair(r[0,0]*X+r[0,1]*Y+r[0,2],r[1,0]*X+r[1,1]*Y+r[1,2]);src=cv.imread(str(original(i)));out=src.copy();base=cv.imread(str(P('render/panels')/file(i))) if i>=16 else src
 if i>=16:out=base.copy()
 speed=float(cv.magnitude(flow[:,:,0],flow[:,:,1]).max());hits=fn(base.ctypes.data,out.ctypes.data,flow.ctypes.data,W,H,.88,40.) if speed>1.17 else 0
 if i<16:return out,hits,speed,'kick'
 # Re-expose only the crest's signed foreground (including its soft shadow) over the moving plate.
 r0=cue['radius']*1.875;angle=cue['angle'];q0=np.clip(f+np.array([-.235,.235]),8,82);corners=curve(q0);travel=1.875*abs(corners[1,0]-corners[0,0])+r0*abs(corners[0,1]-corners[1,1])*np.pi/180
 border=int(np.ceil(r0+min(46,travel+13)));y0=528-border;x0=960-border;sl=np.s_[y0:528+border,x0:960+border];size=(2*border,)*2;center=(959.5-x0,527.25-y0);im=src[sl].astype(np.float32)-base[sl]
 if travel>1.1:
  # The sign in OpenCV is counter-clockwise. Use the actual instantaneous transforms.
  steps=2*min(24,max(4,int(travel*.64)))+1;z=np.linspace(-1,1,steps);vals=curve(np.clip(f+z*.235,8,82));ws=1-.33*z*z;ws/=ws.sum();acc=np.zeros_like(im)
  for (rad,deg),w in zip(vals,ws):
   m=cv.getRotationMatrix2D(center,angle-deg,1.875*rad/r0);tmp=cv.warpAffine(im,m,size,flags=cv.INTER_LINEAR,borderMode=cv.BORDER_CONSTANT);cv.accumulateWeighted(tmp,acc,0) if False else cv.scaleAdd(tmp,float(w),acc,acc)
  im=acc;hits+=int(3.14*r0*r0)
 if hits>0:
  y,x=np.ogrid[:2*border,:2*border];w=np.clip((border-1-np.hypot(x-center[0],y-center[1]))/4,0,1).astype('float32');out[sl]=np.clip(.5+out[sl]+im*w[:,:,None],0,255).astype('uint8')
 return out,hits,max(speed,travel),'turn' if travel>1.1 else 'camera'

def link(src,i):
 dest=final/file(i);assert src.exists() and src.stat().st_size>5000,src
 if not dest.is_symlink():dest.symlink_to(os.path.relpath(src,dest.parent))
 assert dest.resolve()==src.resolve()
stat={};records=[];taps=[];assert P('tests/linked.ready').exists()
for i in range(2330):
 src=original(i);target=conv/file(i);tag='still';hit=0;speed=0;tau=0
 if 1979<=i<=2001:
  src=P('render/heavy')/file(i);meta=json.load(open(src.parent/f'm{i}.json'));assert meta['shutter']==57;dots=meta['more']['dots'];assert dots[-1][-1]==1;tag='vector';taps.append([i,*dots[-1][:4]]);tau=.98;stat[tag]=stat.get(tag,0)+1
 elif i<166:
  q,hit,speed,tag=opening(i);tau=.94 if tag=='turn' else .88
 else:
  fl,tag,tau,cap=model(i)
  if fl is not None:
   fl=np.ascontiguousarray(fl,dtype=np.float32);assert fl.shape==(H,W,2);speed=float(cv.magnitude(fl[:,:,0],fl[:,:,1]).max())
   if speed*tau>1.1:
    a=cv.imread(str(src));assert a.shape==(1080,1920,3);q=a.copy();hit=fn(a.ctypes.data,q.ctypes.data,fl.ctypes.data,W,H,tau,cap)
 if hit>=340 or tag=='turn':
  assert not target.is_symlink();assert cv.imwrite(str(target),q,[cv.IMWRITE_JPEG_QUALITY,98]);src=target;stat[tag]=stat.get(tag,0)+1
 link(src,i);records.append([i,tag,round(speed,3),float(tau),hit]);
 if i in (165,780,1090,1450,1780,2061,2329):print('long exposure',i+1,stat,round(time.time()-t0,1),flush=True)
assert len(records)==2330 and stat['turn']>=26 and stat['photo-wall']>53 and stat['history-pan']>=42 and stat['college']>=32 and stat['vector']==23
assert np.max(np.abs(np.array(taps)-json.load(open('tests/caret.json'))))<.01
P('tests/mb60/effects.json').write_text(json.dumps(records));print('exposed',sum(stat.values()),'samples',flush=True)
