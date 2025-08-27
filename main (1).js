<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <title>Complete and Get Your Key</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body {
      background: linear-gradient(to right, #0f2027, #203a43, #2c5364);
      color: white;
      font-family: Arial, sans-serif;
      text-align: center;
      padding: 50px 20px;
    }
    h1 {
      font-size: 36px;
      margin-bottom: 10px;
    }
    h2 {
      font-size: 28px;
      margin-bottom: 30px;
    }
    button {
      font-size: 18px;
      padding: 12px 25px;
      margin: 20px 0;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      background-color: #00ffcc;
      color: black;
    }
    .hidden {
      display: none;
    }
    .task-btn {
      background-color: #444;
      color: white;
      margin: 30px 0;
    }
    .task-btn.completed {
      background-color: green;
    }
    #finalBtn {
      background-color: grey;
      cursor: not-allowed;
    }
    #finalBtn.enabled {
      background-color: #00ffcc;
      cursor: pointer;
    }
    .key-box {
      background-color: #222;
      padding: 20px;
      margin: 30px auto;
      width: 90%;
      max-width: 400px;
      border-radius: 10px;
      font-size: 20px;
      word-break: break-word;
    }
  </style>
</head>
<body>

  <!-- Etapa 1 -->
  <div id="step1">
    <h1>Complete and Get Your Key</h1>
    <h2>1/2</h2>
    <button onclick="goToStep2()">🚀 Get key</button>
  </div>

  <!-- Etapa 2 -->
  <div id="step2" class="hidden">
    <h1>Complete and Get Your Key</h1>
    <h2>2/2</h2>

    <button class="task-btn" onclick="completeTask(0, 'https://youtube.com/@nighthawkffxz12?si=oV89GBh1r7lpSQlc')">💬 YouTube</button>
    <button class="task-btn" onclick="completeTask(1, 'https://discord.gg/UZ3uMhYc')">Discord</button>
    <button class="task-btn" onclick="completeTask(2, 'https://youtu.be/aC3_OJLUC44?si=CSlry3_5Kt8X1-6H')">Get Delta Key</button>

    <button id="finalBtn" class="task-btn" onclick="goToStep3()" disabled>🎉 Reveal Key</button>
  </div>

  <!-- Etapa 3 -->
  <div id="step3" class="hidden">
    <h1>🎉 Your Key</h1>
    <div class="key-box" id="key">FREE_Night-X7p9k2-M4r8v1-Q2z6n5</div>
    <button onclick="copyKey()">📋 Copy Key</button>
  </div>

  <script>
    let completed = [false, false, false];

    function goToStep2() {
      document.getElementById('step1').classList.add('hidden');
      document.getElementById('step2').classList.remove('hidden');
    }

    function completeTask(index, url) {
      window.open(url, '_blank');
      setTimeout(() => {
        completed[index] = true;
        document.getElementsByClassName('task-btn')[index].classList.add('completed');
        checkAllCompleted();
      }, 50000); // 50 segundos
    }

    function checkAllCompleted() {
      if (completed.every(Boolean)) {
        const finalBtn = document.getElementById('finalBtn');
        finalBtn.disabled = false;
        finalBtn.classList.add('enabled');
      }
    }

    function goToStep3() {
      document.getElementById('step2').classList.add('hidden');
      document.getElementById('step3').classList.remove('hidden');
    }

    function copyKey() {
      const key = document.getElementById('key').innerText;
      navigator.clipboard.writeText(key);
      alert('✅ Key copied to clipboard!');
    }
  </script>
</body>
</html>