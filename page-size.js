// Foldleaf Studio. Inches in, PDF points out. MIT License.
function checkPageSize(page, trimW, trimH, bleed=true) {
  const w = 72*trimW, h = 72*trimH;
  const goal = [w+(bleed?9:0),h+(bleed?18:0)];
  const {media, crop, rotation, unit} = page;
  const finiteBox = b => Array.isArray(b) && b.length===4 && b.every(Number.isFinite) && b[2]>b[0] && b[3]>b[1];
  if (!finiteBox(media) || !finiteBox(crop) || !(unit>0 && unit<=75000) || !Number.isFinite(rotation) || rotation%90) {
    return {issue:'Invalid page geometry. Re-export this page.'};
  }
  let width = (media[2]-media[0])*unit, height = (media[3]-media[1])*unit;
  if(![width,height].every(Number.isFinite))return {issue:'Invalid physical size.'};
  if (Math.abs(rotation%180)===90) [width,height]=[height,width];
  const near=(a,b)=>Math.abs(a-b)<=0.01;
  const is=(x,y)=>near(width,x)&&near(height,y);
  const issues=[];
  if (!is(...goal)) {
    if (is(2*goal[0],goal[1])||is(2*w,h)||is(2*w+18,h+18)) issues.push('Possible spread. Check the fold and split into single pages.');
    else if (bleed && is(w,h)) issues.push('Trim only. Extend the artwork and export with bleed.');
    else if (!bleed && is(w+9,h+18)) issues.push('Includes bleed. Check the print setting.');
    else if (is(goal[1],goal[0])) issues.push('Width and height reversed. Check orientation.');
    else issues.push('Unexpected size. Check the trim, scaling and printer marks.');
  }
  if(media.some((v,i)=>!near(v*unit,crop[i]*unit))) issues.push('CropBox differs from MediaBox. Review the visible area.');
  if(rotation%360)issues.push('Page rotation flag. Check orientation in the preview.');
  if(unit!==1)issues.push('Custom PDF unit. Verify the physical size.');
  return {width,height,issue:issues.join(' ')};
}
if(typeof module!=='undefined')module.exports=checkPageSize;
