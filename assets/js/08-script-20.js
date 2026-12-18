window.toggleTasksPanel = function(){
 const p=document.getElementById('gameTasksPanel');
 if(!p)return;
 const show=p.style.display!=='block';
 p.style.display=show?'block':'none';
 if(show&&document.exitPointerLock)document.exitPointerLock();
};
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'){
  const p=document.getElementById('gameTasksPanel');
  if(p&&p.style.display==='block')p.style.display='none';
 }
});
