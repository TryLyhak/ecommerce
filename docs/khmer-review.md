# Khmer texts to check with a native speaker

The Khmer translations were written without a native speaker. The texts below are the
ones we are least sure about. Check each one in the app (switch to ខ្មែរ) and fix it in
`public/i18n/km.json` (shop) or `public/i18n/admin/km.json` (admin).

| Key | Where it shows | Why it is on this list |
|---|---|---|
| `orders.expiredText` | Order page, when the KHQR code has expired | Long sentence with a quoted button name |
| `orders.khqr.payWithAba` | Order page, KHQR payment button | App name inside a Khmer sentence |
| `provinces.*` (25) | Address form, address cards, checkout, order pages, admin delivery fees | Official spellings: Phnom Penh = ភ្នំពេញ, Banteay Meanchey = បន្ទាយមានជ័យ, Battambang = បាត់ដំបង, Kampong Cham = កំពង់ចាម, Kampong Chhnang = កំពង់ឆ្នាំង, Kampong Speu = កំពង់ស្ពឺ, Kampong Thom = កំពង់ធំ, Kampot = កំពត, Kandal = កណ្ដាល, Kep = កែប, Koh Kong = កោះកុង, Kratie = ក្រចេះ, Mondulkiri = មណ្ឌលគិរី, Oddar Meanchey = ឧត្ដរមានជ័យ, Pailin = ប៉ៃលិន, Preah Sihanouk = ព្រះសីហនុ, Preah Vihear = ព្រះវិហារ, Prey Veng = ព្រៃវែង, Pursat = ពោធិ៍សាត់, Ratanakiri = រតនគិរី, Siem Reap = សៀមរាប, Stung Treng = ស្ទឹងត្រែង, Svay Rieng = ស្វាយរៀង, Takeo = តាកែវ, Tboung Khmum = ត្បូងឃ្មុំ |
| `loyalty.note.*` (5) | My points page, admin customer points history | New sentences for the shop's own points notes |
| `admin.permissions.*` (31) | Admin > Staff > What each role can do | New permission names |
| `orders.sandboxLabel` | Order page, the test-payment banner | "របៀបសាកល្បង" (test mode) replaces the English word SANDBOX |
| `contact.namePlaceholder` | Contact form, example in the name field | Example name: ឧទាហរណ៍ សុខ ដារា |
| `admin.payments.sandbox` | Admin payments list, payment page, order page: tag on test payments | Short tag: សាកល្បង |
| `admin.flash.nameKm`, `admin.flash.nameKmHint` | Admin > Flash sales form | New Khmer name field and its hint |
| `cart.remove` | Cart, the "no longer available" line | Short button: ដកចេញ |
| `admin.categories.intro`, `switchOffText`, `switchOffTextChildren` | Admin > Categories (page text and the switch-off question) | Rewritten: a switched-off category now hides its products too |
| `nav.cartCount` | Shop header: the cart button's name, and the screen-reader message when the cart count changes | កន្ត្រក ទំនិញ {{ count }} (e.g. "Cart, 2 items") |
| `ui.size`, `ui.colour` | Product page (from Batch 6): the titles above the size boxes and colour circles | Short labels: ទំហំ, ពណ៌ |
| `ui.breadcrumb` | Screen readers only: the name of the "Home / Fashion / ..." trail | ផ្លូវរុករក ("navigation path"): is there a more natural word? |
| `ui.pagination`, `ui.pageN` | Screen readers: the page-number row ("Pages") and each number ("Page 3") | ទំព័រ, ទំព័រ {{ page }} |
| `ui.steps`, `ui.stepDone` | Checkout steps (later part): the list name, and "Done" read after a finished step | ជំហាន, រួចរាល់ |
| `ui.errorSummary` | The red box at the top of a long form after a failed save | សូមពិនិត្យប្រអប់ទាំងនេះ ("please check these boxes"): polite enough? |
