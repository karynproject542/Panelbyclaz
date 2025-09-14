const { exec } = require('child_process');

// Start bot + install dependency otomatis
app.get('/bot/start', (req,res)=>{
  const file = req.query.file;
  if(botProcess) botProcess.kill();

  // Jalankan npm install dulu di folder bot
  exec(`cd bot && npm install`, (err, stdout, stderr)=>{
    if(err) console.log(err);
    console.log(stdout);
    console.log(stderr);

    // Setelah install selesai, jalankan bot
    botProcess = spawn('node', [path.join(__dirname,'bot',file)]);
    botProcess.stdout.on('data', d=>console.log(d.toString()));
    botProcess.stderr.on('data', d=>console.log(d.toString()));
    res.send('Bot started + dependency installed');
  });
});