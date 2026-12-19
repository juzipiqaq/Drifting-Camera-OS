function geoStart(mode,lit,finished,shooting){
 const bounds=({'世界':'-1380 -432 3600 2160','大洋洲':'300 670 850 610','美国':'1510 -230 730 660','跨洋':'-30 -110 2050 1010','亚洲':'-545 -365 1790 1210','中国':'0 0 660 610','日本':'463 76 335 350','新加坡':'303 626 10 11'})[mode]
 const world=Object.entries(worldPaths).map(([n,d])=>'<path d="'+d+'" fill="'+(n==='新加坡'&&lit.has('新加坡共和国')?'#b5d7ff':'#e0e8ee')+'" stroke="#657e93" stroke-width="1.1" vector-effect="non-scaling-stroke"><title>'+esc(n)+'</title></path>').join('')
 const prefectures=Object.entries(japan).map(([n,d])=>'<path d="'+d+'" fill="'+(shooting.has(n)?'#ffe098':finished.has(n)?'#9ddfc0':lit.has(n)?'#bfd9f9':'#e1e9f0')+'" stroke="#8396a7" stroke-width=".8" vector-effect="non-scaling-stroke"><title>'+esc(n)+'</title></path>').join('')
 const text=mode==='亚洲'?Object.entries({中国:[280,220],俄罗斯:[320,-160],印度:[65,385],日本:[722,215],蒙古:[300,78],哈萨克斯坦:[-65,65],伊朗:[-186,250],沙特阿拉伯:[-275,360],印度尼西亚:[470,718],菲律宾:[515,476],泰国:[272,465],巴基斯坦:[-43,288],土耳其:[-381,177],韩国:[540,219],越南:[360,456],缅甸:[218,398]}).map(([n,[x,y]])=>'<text x="'+x+'" y="'+y+'" fill="#4e6479" font-size="18" text-anchor="middle">'+n+'</text>').join(''):''
 return '<svg overflow="visible" width="660" height="610" viewBox="'+bounds+'" preserveAspectRatio="xMidYMid meet"><g id="mapTiles">'+world+prefectures+text+usMap(lit,finished,shooting)
}
