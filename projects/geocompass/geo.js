'use strict';
(function(root){
  const RAD=Math.PI/180, R=6371008.8;
  function validate(p){if(!Array.isArray(p)||p.length!==2||p.some(v=>typeof v!=='number'||!Number.isFinite(v))||Math.abs(p[0])>90||Math.abs(p[1])>180)throw new Error('Enter valid latitude (−90 to 90) and longitude (−180 to 180).');}
  function solve(a,b){validate(a);validate(b);const phi1=a[0]*RAD, phi2=b[0]*RAD, dphi=phi2-phi1, dl=(b[1]-a[1])*RAD;const h=Math.min(1,Math.max(0,Math.sin(dphi/2)**2+Math.cos(phi1)*Math.cos(phi2)*Math.sin(dl/2)**2));const distance=2*R*Math.asin(Math.sqrt(h));if(h<1e-25||1-h<1e-14||Math.abs(a[0])===90)return {distance,bearing:null,direction:'Undefined'};const y=Math.sin(dl)*Math.cos(phi2),x=Math.cos(phi1)*Math.sin(phi2)-Math.sin(phi1)*Math.cos(phi2)*Math.cos(dl);const bearing=(Math.atan2(y,x)/RAD+360)%360;return {distance,bearing,direction:['N','NE','E','SE','S','SW','W','NW'][Math.round(bearing/45)%8]};}
  function dms(value,axis){if(!['lat','lon'].includes(axis)||!Number.isFinite(value)||Math.abs(value)>(axis==='lat'?90:180))throw new Error('Invalid coordinate');const total=Math.round(Math.abs(value)*360000);const d=Math.floor(total/360000),m=Math.floor(total/6000)%60,s=(total%6000)/100;return d+'° '+m+'′ '+s.toFixed(2)+'″ '+(axis==='lat'?(value<0?'S':'N'):(value<0?'W':'E'));}
  const api={solve,dms};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.GeoCompass=api;
})(typeof window!=='undefined'?window:globalThis);
