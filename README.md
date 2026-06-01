# foundation-tr

Foundation (Zurb) için Türkçe `aria-label` ve form validation lokalizasyonu.

## Kurulum

```bash
npm install foundation-tr
```

```html
<script src="foundation-tr.js"></script>
<script>FoundationTR.autoInit();</script>
```

## Ne yapar?

| Hedef | Yaptığı |
|---|---|
| `[data-close]`, `.close-button` | `aria-label="Kapat"` |
| `.orbit-previous` / `.orbit-next` | `aria-label="Önceki" / "Sonraki"` |
| `[data-toggle="offCanvas"]`, `.menu-icon` | `aria-label="Menüyü aç"` |
| `.pagination-previous` / `.pagination-next` | Türkçe text + aria-label |
| HTML5 form validation | `setCustomValidity()` Türkçe mesajlar |

## API

- `FoundationTR.strings` — tüm Türkçe metinler
- `FoundationTR.apply(root)` — DOM'a Türkçe aria-label uygular
- `FoundationTR.setupValidationMessages(form)` — form validation Türkçeleştir
- `FoundationTR.autoInit()` — DOM hazır olunca otomatik kur

## Lisans

MIT © İsmail Hakkı Eren

---

# foundation-tr (English)

Turkish localization for Foundation (Zurb) — adds Turkish `aria-label`s and translates HTML5 form validation messages.
