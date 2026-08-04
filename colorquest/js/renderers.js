// Funções visuais auxiliares exportadas para os módulos

export function mixVisual(c1, c2, result){
  return `<div class="mix-visual">
    <div class="mix-swatch" style="background:${c1}"></div>
    <span class="mix-arrow">+</span>
    <div class="mix-swatch" style="background:${c2}"></div>
    <span class="mix-arrow">=</span>
    <div class="mix-swatch" style="background:${result}"></div>
  </div>`;
}

export function swatchPair(colors){
  return `<div style="display:flex;gap:10px;">${colors.map(c=>`<div style="width:64px;height:64px;border-radius:12px;background:${c};box-shadow:0 8px 20px -6px ${c}88;"></div>`).join('')}</div>`;
}

export function paletteVisual(colors){
  return `<div style="display:flex;width:80%;height:64px;border-radius:12px;overflow:hidden;">${colors.map(c=>`<div style="flex:1;background:${c};"></div>`).join('')}</div>`;
}

export function wheelVisual(){
  return `<div style="width:96px;height:96px;border-radius:50%;background:var(--wheel);box-shadow:0 0 0 4px var(--surface-2);"></div>`;
}
