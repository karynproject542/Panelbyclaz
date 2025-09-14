const tabs = document.querySelectorAll('.sidebar ul li');
const tabContents = document.querySelectorAll('.tab');

tabs.forEach(tab=>{
  tab.addEventListener('click', ()=>{
    tabs.forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');
    tabContents.forEach(c=>c.classList.remove('active'));
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

// Bot / File Manager
const fileInput = document.getElementById('fileInput');
const uploadBtn = document.getElementById('uploadBtn');
const botList = document.getElementById('botList');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const restartBtn = document.getElementById('restartBtn');
const fileList = document.getElementById('fileList');
const terminal = document.getElementById('terminal');
const cmdInput = document.getElementById('cmd');

function loadBotList(){
  fetch('/bot/').then(r=>r.text()).then(files=>{
    botList.innerHTML='';
    fileList.innerHTML='';
    files.split('\n').forEach(f=>{
      if(f.trim()){
        botList.innerHTML += `<option value="${f}">${f}</option>`;
        fileList.innerHTML += `<div>${f}</div>`;
      }
    });
  });
}
loadBotList();

uploadBtn.addEventListener('click', async ()=>{
  const file = fileInput.files[0];
  if(!file) return;
  const form = new FormData();
  form.append('file', file);
  await fetch('/bot/upload',{method:'POST', body:form});
  alert('Upload berhasil!');
  loadBotList();
});

startBtn.addEventListener('click', ()=> fetch(`/bot/start?file=${botList.value}`));
stopBtn.addEventListener('click', ()=> fetch(`/bot/stop`));
restartBtn.addEventListener('click', ()=> fetch(`/bot/restart?file=${botList.value}`));

cmdInput.addEventListener('keypress', e=>{
  if(e.key==='Enter'){
    fetch('/bot/cmd',{method:'POST', body:cmdInput.value});
    cmdInput.value='';
  }
});