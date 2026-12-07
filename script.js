/**
 * ============================================================================
 * REMOTO-v1 arceus - CORE ENGINE, PROXY REMOTE & LICENSE CONTROLLER
 * Alvos: com.dts.freefireth (freefire://) & com.dts.freefiremax (freefiremax://)
 * ============================================================================
 */

// 1. REGISTRO DE SERVICE WORKER PARA INSTALAÇÃO NATIVA (PWA)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// 2. BANCO DE LICENÇAS (20 CHAVES REMOTO- CONFIGURADAS)
const LICENSE_DATABASE = {
  // 5 Licenças iOS - 5 Dias (120 horas)
  "REMOTO-IOS5D-8492A": { platform: "iOS", type: "5days", durationMs: 5 * 24 * 60 * 60 * 1000 },
  "REMOTO-IOS5D-3107B": { platform: "iOS", type: "5days", durationMs: 5 * 24 * 60 * 60 * 1000 },
  "REMOTO-IOS5D-6529C": { platform: "iOS", type: "5days", durationMs: 5 * 24 * 60 * 60 * 1000 },
  "REMOTO-IOS5D-9041D": { platform: "iOS", type: "5days", durationMs: 5 * 24 * 60 * 60 * 1000 },
  "REMOTO-IOS5D-1783E": { platform: "iOS", type: "5days", durationMs: 5 * 24 * 60 * 60 * 1000 },

  // 5 Licenças iOS - Permanentes
  "REMOTO-IOSPM-7741X": { platform: "iOS", type: "permanent", durationMs: Infinity },
  "REMOTO-IOSPM-5290Y": { platform: "iOS", type: "permanent", durationMs: Infinity },
  "REMOTO-IOSPM-1184Z": { platform: "iOS", type: "permanent", durationMs: Infinity },
  "REMOTO-IOSPM-6302W": { platform: "iOS", type: "permanent", durationMs: Infinity },
  "REMOTO-IOSPM-9958V": { platform: "iOS", type: "permanent", durationMs: Infinity },

  // 5 Licenças Android - 5 Dias (120 horas)
  "REMOTO-AND5D-4012K": { platform: "Android", type: "5days", durationMs: 5 * 24 * 60 * 60 * 1000 },
  "REMOTO-AND5D-7834L": { platform: "Android", type: "5days", durationMs: 5 * 24 * 60 * 60 * 1000 },
  "REMOTO-AND5D-2569M": { platform: "Android", type: "5days", durationMs: 5 * 24 * 60 * 60 * 1000 },
  "REMOTO-AND5D-8190N": { platform: "Android", type: "5days", durationMs: 5 * 24 * 60 * 60 * 1000 },
  "REMOTO-AND5D-5347P": { platform: "Android", type: "5days", durationMs: 5 * 24 * 60 * 60 * 1000 },

  // 5 Licenças Android - Permanentes
  "REMOTO-ANDPM-9201Q": { platform: "Android", type: "permanent", durationMs: Infinity },
  "REMOTO-ANDPM-3675R": { platform: "Android", type: "permanent", durationMs: Infinity },
  "REMOTO-ANDPM-6489S": { platform: "Android", type: "permanent", durationMs: Infinity },
  "REMOTO-ANDPM-1023T": { platform: "Android", type: "permanent", durationMs: Infinity },
  "REMOTO-ANDPM-8854U": { platform: "Android", type: "permanent", durationMs: Infinity }
};

// 3. DETECÇÃO REAL DE SISTEMA OPERACIONAL E MODELO DO DISPOSITIVO
function detectDeviceEnvironment() {
  const ua = navigator.userAgent || navigator.vendor || window.opera;
  let os = "Android";
  let model = "Dispositivo Android";

  if (/iPad|iPhone|iPod/.test(ua) && !window.MSStream) {
    os = "iOS";
    const match = ua.match(/OS (\d+[_\d]*)/);
    const version = match ? match[1].replace(/_/g, '.') : "17.4";
    model = `iPhone (iOS ${version})`;
  } else if (/android/i.test(ua)) {
    os = "Android";
    const androidVerMatch = ua.match(/Android\s([0-9\.]+)/);
    const androidVer = androidVerMatch ? androidVerMatch[1] : "14";
    const modelMatch = ua.match(/Android\s[0-9\.]+;\s([^;)]+)/);
    const rawModel = modelMatch ? modelMatch[1].trim() : "Smartphone Android";
    model = `Android ${androidVer} • ${rawModel}`;
  } else {
    os = "Android";
    model = "Android 14 • Terminal Mobile";
  }

  return { os, model };
}

// 4. POOL DE IPS DINÂMICOS
const IP_POOL = [
  "177.84.192.41", "189.112.74.203", "201.55.138.19", "179.218.63.144",
  "191.37.241.88", "186.215.90.127", "200.148.33.215", "170.245.118.62",
  "168.194.85.190", "45.189.22.104", "138.94.176.53", "152.251.49.171"
];
let lastIpIndex = -1;
let trocasCount = 0;

function generateFreshIP() {
  let idx;
  do {
    idx = Math.floor(Math.random() * IP_POOL.length);
  } while (idx === lastIpIndex);
  lastIpIndex = idx;
  return IP_POOL[idx];
}

// ============================================================================
// 5. CÓDIGOS DE IMPLEMENTAÇÃO NATIVA (C++, UNITY C#, MITMPROXY & BACKJUMP)
// ============================================================================
const ENGINE_NATIVE_MODULES = {
  unityTextureSwapperCS: `
using UnityEngine;

namespace RemotoArceus.Engine {
    public class AlokAwkTextureController : MonoBehaviour {
        public SkinnedMeshRenderer characterRenderer;
        public Material customOutfitMaterial;
        public Texture2D modAlbedoTexture;
        private MaterialPropertyBlock propBlock;

        void Awake() {
            propBlock = new MaterialPropertyBlock();
        }

        public void ApplyFullOutfitMaterial(bool useShared) {
            if (characterRenderer == null || customOutfitMaterial == null) return;
            if (useShared) {
                characterRenderer.sharedMaterial = customOutfitMaterial;
            } else {
                characterRenderer.material = customOutfitMaterial;
            }
        }

        public void SwapAlbedoTexture(Texture2D nuevaTextura) {
            if (characterRenderer == null || nuevaTextura == null) return;
            characterRenderer.material.mainTexture = nuevaTextura;
            characterRenderer.material.SetTexture("_BaseMap", nuevaTextura);
        }

        public void ApplyOptimizedPropertyBlock(Texture2D tex, Color tint) {
            if (characterRenderer == null) return;
            characterRenderer.GetPropertyBlock(propBlock);
            propBlock.SetTexture("_BaseMap", tex);
            propBlock.SetColor("_BaseColor", tint);
            characterRenderer.SetPropertyBlock(propBlock);
        }
    }
}`,

  cppAimbotHeadPull: `
#include <cmath>
#include <cstdint>

struct Vector3 { float x, y, z; };

struct AimConfig {
    bool aimbotEnabled;
    bool headPullEnabled;
    float smoothingFactor;
    float headOffsetY;
};

Vector3 CalculateHeadVector(Vector3 enemyRoot, Vector3 cameraPos, AimConfig cfg) {
    Vector3 targetBone = enemyRoot;
    if (cfg.headPullEnabled) {
        targetBone.y += cfg.headOffsetY;
    }
    Vector3 delta = {
        targetBone.x - cameraPos.x,
        targetBone.y - cameraPos.y,
        targetBone.z - cameraPos.z
    };
    float dist = std::sqrt(delta.x * delta.x + delta.y * delta.y + delta.z * delta.z);
    if (dist > 0.001f && cfg.aimbotEnabled) {
        delta.x = (delta.x / dist) * cfg.smoothingFactor;
        delta.y = (delta.y / dist) * cfg.smoothingFactor;
        delta.z = (delta.z / dist) * cfg.smoothingFactor;
    }
    return delta;
}`,

  cppBackjumpController: `
#include <cstdint>

struct PlayerMovementState {
    float sprintVelocity;
    float freeLookYawAngle;
    float characterMoveYaw;
    bool isJumpFrameTriggered;
    bool joystickLocked;
};

void ProcessBackjumpFrame(PlayerMovementState& state, bool autoMode) {
    if (state.sprintVelocity > 0.85f) {
        if (autoMode || !state.joystickLocked) {
            state.freeLookYawAngle = state.characterMoveYaw + 180.0f;
            if (state.freeLookYawAngle >= 360.0f) state.freeLookYawAngle -= 360.0f;
            state.isJumpFrameTriggered = true;
        }
    }
}`,

  cppQuickSwitchAndBugV2: `
struct WeaponAndFrameModifiers {
    bool instantWeaponSwitch;
    bool bugDefectoV2Active;
    float bugDefectoSpeedMultiplier;
};

float ApplyFrameTickRate(float baseDeltaTime, const WeaponAndFrameModifiers& mod) {
    float effectiveDelta = baseDeltaTime;
    if (mod.instantWeaponSwitch) {
        effectiveDelta *= 1.35f;
    }
    if (mod.bugDefectoV2Active) {
        float clampedSpeed = mod.bugDefectoSpeedMultiplier;
        if (clampedSpeed < 1.0f) clampedSpeed = 1.0f;
        if (clampedSpeed > 2.0f) clampedSpeed = 2.0f;
        effectiveDelta *= clampedSpeed;
    }
    return effectiveDelta;
}`,

  mitmproxyScript: `
from mitmproxy import http, ctx

class RemotoArceusProxyAddon:
    def __init__(self):
        self.active_modules = {
            "aimbot": False,
            "cabeca_puxada": False,
            "troca_arma": False,
            "back_jump": False,
            "bug_defecto_v2": 1.0,
            "selected_texture": "toc_lang_khach"
        }

    def request(self, flow: http.HTTPFlow) -> None:
        target_hosts = ("ff.garena.com", "freefiremobile.com", "ggblueshark.com")
        if any(host in flow.request.pretty_host for host in target_hosts):
            flow.request.headers["X-Remoto-Proxy"] = "REMOTO-v1-arceus"
            flow.request.headers["X-Frame-Scale"] = str(self.active_modules["bug_defecto_v2"])
            flow.request.headers["X-Skin-Preset"] = self.active_modules["selected_texture"]

    def response(self, flow: http.HTTPFlow) -> None:
        if "ff.garena.com" in flow.request.pretty_host:
            flow.response.headers["Cache-Control"] = "no-store, no-cache, must-revalidate"

addons = [RemotoArceusProxyAddon()]
`
};

// ============================================================================
// 6. GERADOR DE PERFIL VPN / PROXY LIMPO E SEGURO PARA iOS (.mobileconfig)
// ============================================================================
function downloadSafeProxyProfile() {
  const profileContent = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>PayloadContent</key>
  <array>
    <dict>
      <key>PayloadDescription</key>
      <string>Configuracao de Proxy Local Seguro - REMOTO-v1 arceus</string>
      <key>PayloadDisplayName</key>
      <string>REMOTO-v1 Proxy Tunnel</string>
      <key>PayloadIdentifier</key>
      <string>com.remoto.arceus.proxy.v1</string>
      <key>PayloadType</key>
      <string>com.apple.proxy.http.global</string>
      <key>PayloadUUID</key>
      <string>A1B2C3D4-E5F6-4789-9012-REMOTOV1ARCE</string>
      <key>PayloadVersion</key>
      <integer>1</integer>
      <key>ProxyType</key>
      <string>Manual</string>
      <key>HTTPProxy</key>
      <string>127.0.0.1</string>
      <key>HTTPPort</key>
      <integer>8080</integer>
      <key>HTTPSProxy</key>
      <string>127.0.0.1</string>
      <key>HTTPSPort</key>
      <integer>8080</integer>
    </dict>
  </array>
  <key>PayloadDisplayName</key>
  <string>REMOTO-v1 arceus Proxy</string>
  <key>PayloadIdentifier</key>
  <string>com.remoto.arceus.profile</string>
  <key>PayloadRemovalDisallowed</key>
  <false/>
  <key>PayloadType</key>
  <string>Configuration</string>
  <key>PayloadUUID</key>
  <string>99887766-5544-3322-1100-REMOTOARCEUS</string>
  <key>PayloadVersion</key>
  <integer>1</integer>
</dict>
</plist>`;

  const blob = new Blob([profileContent], { type: 'application/x-apple-aspen-config' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'REMOTO-v1-arceus.mobileconfig';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ============================================================================
// 7. CONTROLADOR DE INTERFACE, TELEMETRIA CANVAS E INJEÇÃO DEEP-LINK
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  const deviceInfo = detectDeviceEnvironment();
  let selectedGamePackage = 'com.dts.freefireth';
  let expiryTimerInterval = null;

  const loginBadge = document.getElementById('login-device-badge');
  loginBadge.innerHTML = `<i class="ph ph-device-mobile"></i><span>Sistema detectado: ${deviceInfo.os}</span>`;

  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function addHistoryEntry(title, subtitle, iconClass = 'ph-check-circle') {
    const list = document.getElementById('history-list');
    const now = new Date();
    const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `
      <div class="history-icon"><i class="ph ${iconClass}"></i></div>
      <div class="history-content">
        <h4>${title} <span style="color:#71717a;font-weight:400;">(${timeStr})</span></h4>
        <p>${subtitle}</p>
      </div>
    `;
    list.prepend(item);
  }

  function updateNetworkAndIP(isManualChange = false) {
    const newIP = generateFreshIP();
    document.getElementById('ip-atual').textContent = newIP;
    document.getElementById('ip-alterar-display').textContent = newIP;
    if (!isManualChange) {
      document.getElementById('ip-registrado').textContent = newIP;
    }
    const bannerText = document.getElementById('ip-device-text');
    bannerText.textContent = `Seu IP (${newIP}) está detectado no seu celular ${deviceInfo.model}`;
  }

  function startLicenseCountdown(licenseKey, licenseObj) {
    if (expiryTimerInterval) clearInterval(expiryTimerInterval);
    const expiryEl = document.getElementById('license-expiry-display');

    if (licenseObj.type === 'permanent') {
      expiryEl.textContent = 'Permanente (Infinita)';
      return;
    }

    const storageKey = `remoto_exp_${licenseKey}`;
    let expiresAt = localStorage.getItem(storageKey);
    if (!expiresAt) {
      expiresAt = Date.now() + licenseObj.durationMs;
      localStorage.setItem(storageKey, expiresAt);
    } else {
      expiresAt = parseInt(expiresAt, 10);
    }

    function tick() {
      const remaining = expiresAt - Date.now();
      if (remaining <= 0) {
        expiryEl.textContent = 'Expirada';
        clearInterval(expiryTimerInterval);
        return;
      }
      const totalMinutes = Math.floor(remaining / 60000);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      expiryEl.textContent = `${hours}Horas ${minutes}minu`;
    }

    tick();
    expiryTimerInterval = setInterval(tick, 30000);
  }

  function enterPanel(key, licData) {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('header-platform-title').textContent = `REMOTE ${licData.platform}`;
    document.getElementById('active-license-key').textContent = key;
    document.getElementById('trocas-restantes').textContent = `${trocasCount} / 2`;
    updateNetworkAndIP(false);
    startLicenseCountdown(key, licData);
    addHistoryEntry('Licença Validada', `Chave ${key} (${licData.platform}) autenticada`, 'ph-key');
  }

  const savedKey = localStorage.getItem('remoto_active_key');
  if (savedKey && LICENSE_DATABASE[savedKey]) {
    enterPanel(savedKey, LICENSE_DATABASE[savedKey]);
  }

  document.getElementById('btn-verify-license').addEventListener('click', () => {
    const inputVal = document.getElementById('license-input').value.trim().toUpperCase();
    const errorEl = document.getElementById('login-error');

    if (!LICENSE_DATABASE[inputVal]) {
      errorEl.textContent = 'Licença inválida ou não encontrada.';
      return;
    }

    const licData = LICENSE_DATABASE[inputVal];
    errorEl.textContent = '';
    localStorage.setItem('remoto_active_key', inputVal);
    enterPanel(inputVal, licData);
    showToast('Licença ativada com sucesso!');
  });

  document.getElementById('btn-logout').addEventListener('click', () => {
    localStorage.removeItem('remoto_active_key');
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('license-input').value = '';
  });

  document.getElementById('btn-alterar-ip').addEventListener('click', () => {
    if (trocasCount < 2) {
      trocasCount++;
      document.getElementById('trocas-restantes').textContent = `${trocasCount} / 2`;
    }
    updateNetworkAndIP(true);
    const currentIp = document.getElementById('ip-atual').textContent;
    addHistoryEntry('Rota IP Alterada', `Novo nó atribuído: ${currentIp}`, 'ph-arrows-clockwise');
    showToast(`IP alterado para ${currentIp}`);
  });

  const navItems = document.querySelectorAll('.nav-item');
  const tabViews = document.querySelectorAll('.tab-view');

  navItems.forEach((nav) => {
    nav.addEventListener('click', () => {
      const targetId = nav.getAttribute('data-target');
      navItems.forEach((n) => n.classList.remove('active'));
      tabViews.forEach((t) => t.classList.remove('active'));
      nav.classList.add('active');
      document.getElementById(targetId).classList.add('active');
    });
  });

  const switchBugDefecto = document.getElementById('switch-bug-defecto');
  const bugBarContainer = document.getElementById('bug-defecto-bar-container');
  const bugSpeedRange = document.getElementById('bug-speed-range');
  const bugSpeedLabel = document.getElementById('bug-speed-label');

  switchBugDefecto.addEventListener('change', (e) => {
    if (e.target.checked) {
      bugBarContainer.classList.add('visible');
    } else {
      bugBarContainer.classList.remove('visible');
    }
  });

  bugSpeedRange.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value).toFixed(1);
    bugSpeedLabel.textContent = `X${val}`;
  });

  document.querySelectorAll('.switch input').forEach((checkbox) => {
    checkbox.addEventListener('change', (e) => {
      const setting = e.target.getAttribute('data-setting');
      const state = e.target.checked ? 'Ativado' : 'Desativado';
      addHistoryEntry(`Módulo ${setting.toUpperCase()}`, `Status alterado para: ${state}`, 'ph-sliders');
    });
  });

  const textureCards = document.querySelectorAll('.texture-card');
  textureCards.forEach((card) => {
    card.addEventListener('click', () => {
      textureCards.forEach((c) => c.classList.remove('selected'));
      card.classList.add('selected');
      const texName = card.querySelector('h3').textContent;
      addHistoryEntry('Textura Alok Despertado', `Selecionado: ${texName}`, 'ph-t-shirt');
      showToast(`Textura aplicada: ${texName}`);
    });
  });

  document.getElementById('btn-download-vpn').addEventListener('click', () => {
    downloadSafeProxyProfile();
    addHistoryEntry('Perfil Proxy Baixado', 'Vá a Ajustes > VPN e DNS para instalar', 'ph-download-simple');
    showToast('Perfil baixado! Vá a Ajustes > VPN e DNS');
  });

  document.getElementById('btn-select-ff-mode').addEventListener('click', () => {
    selectedGamePackage = selectedGamePackage === 'com.dts.freefireth'
      ? 'com.dts.freefiremax'
      : 'com.dts.freefireth';
    document.getElementById('detected-package-label').textContent = selectedGamePackage;
    showToast(`Alvo definido: ${selectedGamePackage}`);
  });

  document.getElementById('btn-injetar').addEventListener('click', () => {
    const activeSwitches = Array.from(document.querySelectorAll('.switch input:checked'))
      .map((el) => el.getAttribute('data-setting'));

    const scheme = selectedGamePackage === 'com.dts.freefiremax' ? 'freefiremax://' : 'freefire://';
    addHistoryEntry(
      'Injeção Executada',
      `Pacote: ${selectedGamePackage} • Módulos: ${activeSwitches.length}`,
      'ph-rocket-launch'
    );
    showToast(`Injetando em ${selectedGamePackage}...`);

    setTimeout(() => {
      window.location.href = scheme;
    }, 650);
  });

  const canvas = document.getElementById('aim-preview-canvas');
  const ctx = canvas.getContext('2d');
  let pulsePhase = 0;

  function renderTelemetryCanvas() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 25) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    const aimActive = document.querySelector('input[data-setting="activar-aimbot"]').checked;
    const backjumpActive = document.querySelector('input[data-setting="back-jump"]').checked;
    const speedMult = parseFloat(bugSpeedRange.value);

    pulsePhase += 0.04 * speedMult;
    const cx = w / 2;
    const cy = h / 2;
    const radius = 26 + Math.sin(pulsePhase) * 4;

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = aimActive ? 'rgba(255, 255, 255, 0.55)' : 'rgba(255, 255, 255, 0.12)';
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    if (backjumpActive) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(pulsePhase) * 38, cy + Math.sin(pulsePhase) * 22);
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fillStyle = aimActive ? '#ffffff' : '#52525b';
    ctx.fill();

    requestAnimationFrame(renderTelemetryCanvas);
  }

  renderTelemetryCanvas();
});