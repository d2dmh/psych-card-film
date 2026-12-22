// 每个编号导出一张牌面；编号等于牌数时导出牌背
grab=i=>{const m=mk(880,1440),c=m.getContext("2d");c.fillStyle="#0a0a16";c.fillRect(0,0,880,1440);c.imageSmoothingQuality="high";c.drawImage(i<cardS.length?cardS[i]:cardB,0,0,880,1440);return m.toDataURL("image/jpeg",.9).split(",")[1]}
