(function () {
  "use strict";
  var cv = document.getElementById("cv"), c = cv.getContext("2d"), t = 0;
  function tinh() {
    var lux = Number(document.getElementById("lux").value), dao = document.getElementById("dao").checked;
    var R = 500000 * Math.pow(lux, -0.7), U = 5 * 10000 / (10000 + R), adc = Math.round(U / 5 * 1023);
    var pwm = Math.round(dao ? (1023 - adc) * 255 / 1023 : adc * 255 / 1023);
    document.getElementById("vlux").textContent = lux;
    document.getElementById("adc").textContent = adc + " (U = " + U.toFixed(2).replace(".", ",") + " V)";
    document.getElementById("pwm").textContent = pwm;
    document.getElementById("duty").textContent = Math.round(pwm / 255 * 100) + " %";
    document.getElementById("ma").textContent = "const int cam = A0, led = 9;\nvoid setup() {\n  pinMode(led, OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int giatri = analogRead(cam);          // 0–1023\n  int dosang = map(giatri, 0, 1023, " + (dao ? "255, 0" : "0, 255") + ");\n  analogWrite(led, dosang);              // PWM 0–255\n  Serial.println(giatri);\n  delay(50);\n}";
    return { lux: lux, pwm: pwm };
  }
  function ve() {
    var s = tinh(); t += 1;
    c.clearRect(0, 0, 1000, 360);
    var bg = Math.min(1, s.lux / 1000); c.fillStyle = "rgb(" + Math.round(20 + 215 * bg) + "," + Math.round(25 + 215 * bg) + "," + Math.round(45 + 200 * bg) + ")"; c.fillRect(0, 0, 1000, 200);
    c.fillStyle = "#facc15"; c.globalAlpha = bg; c.beginPath(); c.arc(90, 70, 40, 0, 7); c.fill(); c.globalAlpha = 1;
    /* bo mạch */
    c.fillStyle = "#0e7490"; c.fillRect(380, 60, 240, 130); c.fillStyle = "#fff"; c.font = "bold 18px sans-serif"; c.fillText("ARDUINO UNO", 440, 130);
    c.fillStyle = "#ef4444"; c.fillRect(250, 110, 40, 22); c.fillStyle = "#0f172a"; c.font = "14px sans-serif"; c.fillText("LDR", 254, 152); c.fillText("A0", 390, 125);
    c.strokeStyle = "#334155"; c.lineWidth = 3; c.beginPath(); c.moveTo(290, 121); c.lineTo(380, 121); c.moveTo(620, 121); c.lineTo(760, 121); c.stroke(); c.fillText("chân 9", 630, 112);
    var k = s.pwm / 255; c.fillStyle = "rgba(239,68,68," + (0.15 + 0.85 * k) + ")"; c.shadowColor = "#ef4444"; c.shadowBlur = 60 * k; c.beginPath(); c.arc(790, 121, 26, 0, 7); c.fill(); c.shadowBlur = 0; c.fillStyle = "#0f172a"; c.fillText("LED", 776, 170);
    /* xung PWM */
    c.fillStyle = "#0f172a"; c.fillText("Tín hiệu PWM ở chân 9 (chu kì ≈ 2 ms)", 40, 232);
    c.strokeStyle = "#dc2626"; c.lineWidth = 2; c.beginPath(); var x = 40, y1 = 330, y0 = 260;
    for (var i = 0; i < 8; i++) { var w = 110, on = w * k; c.moveTo(x, y1); if (on > 0) { c.lineTo(x, y0); c.lineTo(x + on, y0); c.lineTo(x + on, y1); } c.lineTo(x + w, y1); x += w; }
    c.stroke();
    requestAnimationFrame(ve);
  }
  requestAnimationFrame(ve);
})();
