// Drawing helpers shared by every chapter
const G=(id,a,b,h,x)=>`<svg class="scn" viewBox="0 0 640 220" role="img" aria-label="${h}"><defs><linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="640" height="220" fill="url(#g${id})"/>${x}</svg>`;
const star=(x,y,k=1)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0-10L2.6-2.6 10 0 2.6 2.6 0 10-2.6 2.6-10 0-2.6-2.6z" fill="#d9b24a"/>`;
