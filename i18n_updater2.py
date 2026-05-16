import re

with open('src/App.jsx', 'r') as f:
    content = f.read()

# Fix string literals
content = content.replace('"{t.app.ios}"', 't.app.ios')
content = content.replace('"{t.app.android}"', 't.app.android')

# In AppDownload, there's another string: "iOS va Android uchun mavjud. Ilova orqali yaqin stansiyani toping,\n            powerbank oling va to'lovni boshqaring."
# I'll just use {t.app.subtitle} for the whole paragraph instead of piecemeal parts.
content = content.replace('iOS va {t.app.android} mavjud. {t.app.badge} orqali yaqin stansiyani toping,\n            powerbank oling va to\'lovni boshqaring.', '{t.app.subtitle}')

with open('src/App.jsx', 'w') as f:
    f.write(content)
