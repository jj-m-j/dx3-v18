#include <algorithm>
#include <cmath>
#include <cstdint>
using namespace std;
// 60p shutter integration on the current plate, without borrowing colors from other frames.
// A motion vector is distance in full-resolution pixels per 1/60 s. Center-weighted shutter.
extern "C" long expose(const uint8_t* src,uint8_t* dst,const float* field,int nx,int ny,float shutter,float cap){
 const int W=1920,H=1080;long cnt=0;
 for(int y=0;y<H;++y){
  float yf=max(0.f,(y+.5f)*ny/H-.5f);int y0=min(int(yf),ny-2);float u=min(1.f,yf-y0);
  for(int x=0;x<W;++x){int pos=(y*W+x)*3;
   float xf=max(0.f,(x+.5f)*nx/W-.5f);int x0=min(int(xf),nx-2);float v=min(1.f,xf-x0);
   const float *m=field+(y0*nx+x0)*2;
   float dx=shutter*((1-u)*(m[0]+v*(m[2]-m[0]))+u*(m[2*nx]+v*(m[2*nx+2]-m[2*nx])));
   float dy=shutter*((1-u)*(m[1]+v*(m[3]-m[1]))+u*(m[2*nx+1]+v*(m[2*nx+3]-m[2*nx+1])));
   float sq=dx*dx+dy*dy;if(!(sq>1.0f))continue;float length=sqrtf(sq);
   if(length>cap){dx*=cap/length;dy*=cap/length;length=cap;}
   // Symmetric samples at < 1 px pitch on large displacements; keep text still at rest.
   int half=min(48,1+(int)(.49f*length)),num=half*2+1;
   float fx=dx/num,fy=dy/num;int r=0,g=0,b=0,sum=0;
   for(int z=-half;z<=half;++z){
    int tx=max(0,min(((W-1)<<5)-1,(int)(32.f*(x+z*fx)+.5f))),ty=max(0,min(((H-1)<<5)-1,(int)(32.f*(y+z*fy)+.5f)));
    int ix=tx>>5,iy=ty>>5,a=tx&31,h=ty&31;const uint8_t *p=src+(iy*W+ix)*3;
    int m0=(32-a)*(32-h),m1=a*(32-h),m2=(32-a)*h,m3=a*h;
    int w=12-(4*z*z)/(half*half);sum+=w;
    b+=w*(m0*p[0]+m1*p[3]+m2*p[W*3]+m3*p[W*3+3]);
    g+=w*(m0*p[1]+m1*p[4]+m2*p[W*3+1]+m3*p[W*3+4]);
    r+=w*(m0*p[2]+m1*p[5]+m2*p[W*3+2]+m3*p[W*3+5]);
   }
   int strength=min(16,int((length-1.f)*11.f));if(!strength)continue;
   int den=1024*sum;
   auto mix=[&](int ch,int val){dst[pos+ch]=(strength*((val+den/2)/den)+(16-strength)*src[pos+ch]+8)>>4;};
   mix(0,b);mix(1,g);mix(2,r);cnt++;
  }
 }
 return cnt;
}
