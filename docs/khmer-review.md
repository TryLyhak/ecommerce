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
| `nav.payments`, `nav.freeDelivery` | Shop header, top bar (computers): the payment line, and "Free delivery over $50" (the amount comes from the delivery settings) | បង់ប្រាក់ពេលទទួលទំនិញ និងតាម KHQR; ដឹកជញ្ជូនឥតគិតថ្លៃ ពេលទិញលើស {{ amount }} |
| `nav.trackOrder`, `nav.help`, `nav.helpLinks` | Top bar links and the phone menu; the footer | តាមដានការបញ្ជាទិញ, ជំនួយ, តំណជំនួយ (screen readers only) |
| `nav.search`, `nav.wishlistShort`, `nav.compareShort` | Header: the black search button (screen readers), the small labels under the icons | ស្វែងរក, ចំណូលចិត្ត, ប្រៀបធៀប |
| `nav.categories`, `nav.newArrivals`, `nav.topDeals`, `nav.hot`, `nav.bestSellers` | Category row, phone menu, footer. "Hot" is the small pill shown only while a flash sale runs | ប្រភេទទំនិញ, ទំនិញមកដល់ថ្មី, ការបញ្ចុះតម្លៃពិសេស, ក្ដៅៗ (is this the right word for a "hot deal" pill?), លក់ដាច់ជាងគេ |
| `nav.shopMenu`, `nav.menu`, `nav.openMenu`, `nav.allIn`, `nav.settings` | Phone menu drawer: its title, the ☰ button (screen readers), "All in Fashion", "Language and theme" | ម៉ឺនុយហាង, ម៉ឺនុយ, បើកម៉ឺនុយ, ទាំងអស់ក្នុង {{ name }}, ភាសា និងពណ៌ផ្ទៃ |
| `footer.weAccept`, `footer.cod` | Footer: "We accept" with the two payment chips | យើងទទួលការបង់ប្រាក់, បង់ប្រាក់ពេលទទួលទំនិញ |
| `cart.viewCart`, `cart.quantityShort` | Mini cart (the drawer that opens from the cart icon) | មើលកន្ត្រក, ចំនួន {{ count }} |
| `home.sections.trending` | Home page (Part 3): Trending now | កំពុងពេញនិយម |
| `home.sections.recommended` | Home page (Part 3): Recommended for you | ណែនាំសម្រាប់អ្នក |
| `home.viewAllShort` | Home page (Part 3): View all | មើលទាំងអស់ |
| `home.scrollBack` | Home page (Part 3): Show earlier categories | បង្ហាញប្រភេទមុន |
| `home.scrollForward` | Home page (Part 3): Show more categories | បង្ហាញប្រភេទបន្ថែម |
| `home.tiles.upTo` | Home page (Part 3): Up to -{{ percent }}% | បញ្ចុះតម្លៃរហូតដល់ {{ percent }}% |
| `home.tiles.flashTitle` | Home page (Part 3): Deals for a short time | តម្លៃពិសេសសម្រាប់រយៈពេលខ្លី |
| `home.tiles.flashAction` | Home page (Part 3): Shop the deals | ទិញទំនិញបញ្ចុះតម្លៃ |
| `home.tiles.newTitle` | Home page (Part 3): Fresh in the shop | ទំនិញថ្មីក្នុងហាង |
| `home.tiles.newAction` | Home page (Part 3): Explore now | មើលឥឡូវនេះ |
| `home.tiles.bestTitle` | Home page (Part 3): Our customers' favourites | ទំនិញដែលអតិថិជនចូលចិត្តបំផុត |
| `home.tiles.bestAction` | Home page (Part 3): See the favourites | មើលទំនិញពេញនិយម |
| `home.trust.cod` | Home page (Part 3): Cash on delivery | បង់ប្រាក់ពេលទទួលទំនិញ |
| `home.trust.codText` | Home page (Part 3): Pay when your order arrives. | បង់ប្រាក់នៅពេលទំនិញមកដល់។ |
| `home.trust.khqr` | Home page (Part 3): KHQR payments | ការបង់ប្រាក់តាម KHQR |
| `home.trust.khqrText` | Home page (Part 3): Scan and pay with your bank app. | ស្កេន ហើយបង់ប្រាក់ជាមួយកម្មវិធីធនាគាររបស់អ្នក។ |
| `home.trust.province` | Home page (Part 3): Delivery to your province | ដឹកជញ្ជូនដល់ខេត្តរបស់អ្នក |
| `home.trust.provinceText` | Home page (Part 3): The delivery fee is shown at checkout. | តម្លៃដឹកជញ្ជូនបង្ហាញនៅពេលទូទាត់ប្រាក់។ |
| `home.trust.chat` | Home page (Part 3): Live chat help | ជំនួយតាមការជជែកផ្ទាល់ |
| `home.trust.chatText` | Home page (Part 3): Ask us in the chat on any page. | សួរយើងតាមប្រអប់ជជែកនៅគ្រប់ទំព័រ។ |
| `product.addNamed` | Product cards, the square cart button (screen readers): Add {{ name }} to cart | ដាក់ {{ name }} ចូលកន្ត្រក |
| `product.chooseOptionsFor` | Product cards, the cart button of a product with options (screen readers): Choose options for {{ name }} | ជ្រើសរើសជម្រើសសម្រាប់ {{ name }} |
| `common.home` | Product list (Part 4): Home | ទំព័រដើម |
| `catalog.resultsTitle` | Product list (Part 4): Results for “{{ term }}” | លទ្ធផលសម្រាប់ “{{ term }}” |
| `catalog.count` | Product list (Part 4): {{ count }} product / {{ count }} products | ផលិតផល {{ count }} / ផលិតផល {{ count }} |
| `catalog.filters` | Product list (Part 4): Filters | តម្រង |
| `catalog.filtersOn` | Product list (Part 4): {{ count }} filter on / {{ count }} filters on | បើកតម្រង {{ count }} / បើកតម្រង {{ count }} |
| `catalog.showResults` | Product list (Part 4): Show {{ count }} product / Show {{ count }} products | បង្ហាញផលិតផល {{ count }} / បង្ហាញផលិតផល {{ count }} |
| `catalog.price` | Product list (Part 4): Price | តម្លៃ |
| `catalog.activeFilters` | Product list (Part 4): Filters that are on | តម្រងដែលកំពុងប្រើ |
| `catalog.removeFilter` | Product list (Part 4): Remove filter: | ដកតម្រងចេញ៖ |
| `catalog.priceBetween` | Product list (Part 4): {{ min }} to {{ max }} | ពី {{ min }} ដល់ {{ max }} |
| `catalog.priceAtLeast` | Product list (Part 4): {{ min }} or more | {{ min }} ឡើងទៅ |
| `catalog.priceAtMost` | Product list (Part 4): Up to {{ max }} | រហូតដល់ {{ max }} |
| `catalog.productsHeading` | Product list (Part 4): Products | ផលិតផល |
| `catalog.backHome` | Product list (Part 4): Back to the home page | ត្រឡប់ទៅទំព័រដើម |
| `product.quantity` | Product page (Part 5): Quantity | ចំនួន |
| `product.descriptionTitle` | Product page (Part 5): Description | ការពិពណ៌នា |
| `product.noDescription` | Product page (Part 5): This product has no description yet. | ផលិតផលនេះមិនទាន់មានការពិពណ៌នានៅឡើយទេ។ |
| `product.specsTitle` | Product page (Part 5): Specifications | លក្ខណៈបច្ចេកទេស |
| `product.reviewsTitle` | Product page (Part 5): Reviews | ការវាយតម្លៃ |
| `product.delivery.title` | Product page (Part 5): Delivery | ការដឹកជញ្ជូន |
| `product.delivery.provinces` | Product page (Part 5): We deliver to {{ count }} province. / We deliver to {{ count }} provinces. | យើងដឹកជញ្ជូនទៅ {{ count }} ខេត្តក្រុង។ / យើងដឹកជញ្ជូនទៅ {{ count }} ខេត្តក្រុង។ |
| `product.delivery.zoneFree` | Product page (Part 5): {{ zone }}: {{ fee }}, free on orders of {{ min }} or more | {{ zone }}៖ {{ fee }} ឥតគិតថ្លៃសម្រាប់ការបញ្ជាទិញចាប់ពី {{ min }} ឡើងទៅ |
| `product.delivery.zoneFee` | Product page (Part 5): {{ zone }}: {{ fee }} | {{ zone }}៖ {{ fee }} |
| `product.delivery.checkout` | Product page (Part 5): Your exact delivery fee is shown at checkout, after you choose your address. | ថ្លៃដឹកជញ្ជូនពិតប្រាកដនឹងបង្ហាញនៅពេលទូទាត់ប្រាក់ បន្ទាប់ពីអ្នកជ្រើសរើសអាសយដ្ឋាន។ |
| `product.delivery.payment` | Product page (Part 5): Pay with cash on delivery or by KHQR. | បង់ប្រាក់ពេលទទួលទំនិញ ឬតាម KHQR។ |
| `checkout.stepAddress` | Checkout (Part 6): Delivery address | អាសយដ្ឋានដឹកជញ្ជូន |
| `checkout.stepDelivery` | Checkout (Part 6): Delivery | ការដឹកជញ្ជូន |
| `checkout.stepPayment` | Checkout (Part 6): Payment method | វិធីបង់ប្រាក់ |
| `checkout.stepReview` | Checkout (Part 6): Review your order | ពិនិត្យការបញ្ជាទិញ |
| `checkout.noteLabel` | Checkout (Part 6): Note for the courier (optional) | កំណត់ចំណាំសម្រាប់អ្នកដឹកជញ្ជូន (មិនចាំបាច់) |
| `checkout.steps.address` | Checkout stepper (Part 6): Address | អាសយដ្ឋាន |
| `checkout.steps.delivery` | Checkout stepper (Part 6): Delivery | ដឹកជញ្ជូន |
| `checkout.steps.payment` | Checkout stepper (Part 6): Payment | បង់ប្រាក់ |
| `checkout.steps.review` | Checkout stepper (Part 6): Review | ពិនិត្យ |
| `orders.col.order` | Orders table column (Part 7): Order | ការបញ្ជាទិញ |
| `orders.col.date` | Orders table column (Part 7): Date | កាលបរិច្ឆេទ |
| `orders.col.items` | Orders table column (Part 7): Items | ទំនិញ |
| `orders.col.payment` | Orders table column (Part 7): Payment | ការបង់ប្រាក់ |
| `orders.col.status` | Orders table column (Part 7): Status | ស្ថានភាព |
| `orders.col.total` | Orders table column (Part 7): Total | សរុប |
| `auth.register.errors.confirmRequired` | Reset password page: under an empty "Confirm password" field and in the red box at the top | New sentence: សូមវាយពាក្យសម្ងាត់ថ្មីម្ដងទៀត។ ("please type the new password again") |
| `contact.chatHint`, `contact.basedIn` | Contact page: the small labels above "Chat with us" and above the district | ផលិតផល ការបញ្ជាទិញ ឬការដឹកជញ្ជូន; មានមូលដ្ឋាននៅ ("based in"): natural enough? |
| `chat.subtitle` | Chat panel, the small line under "Chat with Scott Shop" | Rewritten with no reply-time promise: សួរយើងអំពីផលិតផល ការបញ្ជាទិញ ឬការដឹកជញ្ជូន។ |
| `admin.menu.navLabel`, `admin.menu.groups.*` (6) | Admin side menu: the group names above the links (the menu's name is for screen readers) | ម៉ឺនុយគ្រប់គ្រង; ការលក់ (Sales), ទំនិញ (Catalog), អតិថិជន និងបុគ្គលិក (People), ការកំណត់ (Settings), ការវិភាគ (Insights), ជំនួយអតិថិជន (Support): short and natural enough? |
| `admin.common.filters`, `admin.common.showResults`, `admin.common.showResultsPlain` | Admin lists on a phone: the "Filters" button and drawer title, and the drawer's "Show 12 results" button | តម្រង; បង្ហាញលទ្ធផល {{ count }} (the same for one and many): natural enough? |
| `admin.common.requiredMark` | Admin forms and pop-ups: the word after a label that must be filled in, e.g. "Name (required)" | (ត្រូវតែបំពេញ): natural enough? (Some older labels already say (ចាំបាច់) in their own text.) |
| `admin.chat.liveMessage`, `admin.chat.messagesLabel` | Admin support chat: what a screen reader says when a customer writes ("New message from Dara: …"), and the name of the message list | សារថ្មីពី {{ name }}៖ {{ text }}; សារ: natural enough? |
| `catalog.brand`, `catalog.allBrands`, `catalog.brandsChosen`, `catalog.availability`, `catalog.inStockOnly` | Product list: the Brand filter (dropdown on a computer, list in the phone drawer), its button text, and the "In stock only" checkbox and tag (Part 18) | ម៉ាក (brand); គ្រប់ម៉ាក (all brands); {{ count }} ម៉ាក (2 brands); ស្ថានភាពស្តុក (availability); មានក្នុងស្តុកតែប៉ុណ្ណោះ (in stock only): natural enough? Is ម៉ាក the usual shop word for brand? For "In stock only", would តែទំនិញមានក្នុងស្តុក ("only items in stock") sound more natural? |
| `admin.stock.reasons.order_returned`, `admin.stock.reasons.variant_deleted` | Admin > Stock history: the "Why" column and the reason filter (Batch 3a) | ការបញ្ជាទិញបានប្រគល់វិញ (មិនទាន់បង់ប្រាក់) (order returned, unpaid); បានលុបជម្រើស (option deleted): natural enough? |
| `common.errors.pageTitle`, `common.errors.pageText` | The message when a page (e.g. the admin area) cannot open because the server does not answer, with "Try again" (Batch 3a) | យើងមិនអាចបើកទំព័រនេះបានទេ; ម៉ាស៊ីនមេរបស់ហាងមិនបានឆ្លើយតបទេ។ សូមពិនិត្យការតភ្ជាប់អ៊ីនធឺណិតរបស់អ្នក រួចព្យាយាមម្ដងទៀត។ |
| `cart.loadErrorTitle`, `cart.loadErrorText`, `cart.staleText` | Cart page and mini cart, when the cart cannot be loaded (Batch 3a) | យើងមិនអាចផ្ទុកកន្ត្រកទំនិញរបស់អ្នកបានទេ; សូមពិនិត្យការតភ្ជាប់អ៊ីនធឺណិតរបស់អ្នក រួចព្យាយាមម្ដងទៀត។; យើងមិនអាចធ្វើបច្ចុប្បន្នភាពកន្ត្រកទំនិញរបស់អ្នកបានទេ ដូច្នេះតម្លៃ និងស្តុកខាងក្រោមអាចមិនទាន់សម័យ។ Is មិនទាន់សម័យ the right word for "out of date"? |
| `auth.sessionExpired` | Short message (toast) on a public page (home, products, cart) when the sign-in has expired; the visitor is signed out quietly (Batch 3a change) | វគ្គចូលរបស់អ្នកបានផុតកំណត់។ សូមចូលម្ដងទៀត។ Is វគ្គចូល clear for "session", or would ការចូលគណនីរបស់អ្នកបានផុតកំណត់ sound more natural? |
| `common.errors.loadTitle` | The heading above "Try again" when the checkout, orders, order, wishlist, addresses or points page cannot load its information (Batch 3b) | យើងមិនអាចផ្ទុកព័ត៌មាននេះបានទេ: natural enough? |
| `admin.chat.replyTo` | Admin support chat: the reply box, now naming the customer so staff always see whose chat it is (Batch 4) | ឆ្លើយតបទៅ {{ name }}... (Enter ដើម្បីផ្ញើ, Shift+Enter ដើម្បីចុះបន្ទាត់): natural enough? |
| `admin.unsaved.title`, `admin.unsaved.text`, `admin.unsaved.leave`, `admin.unsaved.stay` | Admin product form: the question when leaving with changes that are not saved (Batch 4) | ចាកចេញដោយមិនរក្សាទុក?; ការផ្លាស់ប្តូររបស់អ្នកមិនទាន់បានរក្សាទុកនៅឡើយទេ។ ប្រសិនបើអ្នកចាកចេញពីទំព័រនេះឥឡូវ ការផ្លាស់ប្តូរទាំងនោះនឹងបាត់បង់។; ចាកចេញដោយមិនរក្សាទុក (button); បន្តកែសម្រួល (Keep editing): natural enough? |
| `auth.login.profileFailed` | Login page: the password was right but the account details did not load (even after a second try), so the visitor is not signed in (Batch 5) | មិនអាចផ្ទុកព័ត៌មានគណនីរបស់អ្នកបានទេ ដូច្នេះអ្នកមិនទាន់បានចូលគណនីនៅឡើយទេ។ សូមព្យាយាមម្ដងទៀត។: natural enough? |
| `auth.register.profileFailed` | Register page: the account was created, but the account details did not load (even after a second try), so the visitor is not signed in (WEB-03) | បានបង្កើតគណនីរបស់អ្នកហើយ ប៉ុន្តែអ្នកមិនទាន់បានចូលគណនីនៅឡើយទេ។ សូមប្រើតំណ «ចូលគណនី» ខាងក្រោម។ The words in « » must stay the same as the link on that page (`auth.register.signIn`): natural enough? |
| `auth.register.errors.phoneTooLong`, `addresses.errors.districtTooLong` | Register and address forms: the field is too long (Batch 6) | លេខទូរសព្ទត្រូវមានមិនលើសពី 20 តួអក្សរ។; ស្រុក/ខណ្ឌត្រូវមានមិនលើសពី 255 តួអក្សរ។: natural enough? |
| `addresses.provincesFailed` | Address form: the province list did not load, shown above "Try again" (Batch 6) | មិនអាចផ្ទុកបញ្ជីខេត្ត/រាជធានីបានទេ។: natural enough? |
| `admin.notifications.msg.staff_order_cancelled`, `admin.notifications.msg.staff_review_new` | Admin bell: a customer cancelled an order; a new review waits for approval (Batch 7) | ការបញ្ជាទិញ {{ order_number }} ពី {{ customer_name }} ({{ total }}) ត្រូវបានអតិថិជនលុបចោល។; ការវាយតម្លៃថ្មីលើ {{ product }} កំពុងរង់ចាំការអនុម័តរបស់អ្នក។: natural enough? |
| `addresses.errors.streetTooLong` | Address form: the address line is too long (Batch 8) | អាសយដ្ឋានត្រូវមានមិនលើសពី 255 តួអក្សរ។: natural enough? |
| `admin.audit.action.attribute.*`, `admin.audit.action.attribute_value.*` | Admin audit log: option type / option value created, edited, deleted (Batch 8) | បានបង្កើត/បានកែប្រែ/បានលុបប្រភេទជម្រើស; បានបន្ថែម/បានកែប្រែ/បានលុបតម្លៃជម្រើស: natural enough? |
| `admin.audit.field.*` (discount_type, discount_value, value, value_km, min_subtotal, max_discount, starts_at, ends_at, expires_at, usage_limit, per_customer_limit, products) | Admin audit log: names of coupon, flash sale and option fields (Batch 8) | ប្រភេទបញ្ចុះតម្លៃ; តម្លៃបញ្ចុះ; តម្លៃ; តម្លៃជាភាសាខ្មែរ; ការទិញអប្បបរមា; ការបញ្ចុះតម្លៃអតិបរមា; ចាប់ផ្ដើម; បញ្ចប់; ចំនួនប្រើសរុប; ចំនួនប្រើក្នុងមួយអតិថិជន; ផលិតផល (same words as the coupon and flash sale forms) |
| `admin.audit.optionType`, `admin.audit.productsList`, `admin.audit.productsBefore`, `admin.audit.productsAfter`, `admin.audit.flashProduct` | Admin audit log details: option type, and each flash sale product with its discount (Batch 8) | ប្រភេទជម្រើស; ផលិតផល៖; ផលិតផលមុនពេលកែ៖; ផលិតផលក្រោយពេលកែ៖; លេខផលិតផល {{ id }}៖ បញ្ចុះ {{ discount }}: natural enough? |
| `admin.audit.timeNote` | Admin audit log footnote: now also says dates in the details are Phnom Penh time (Batch 8) | ... កាលបរិច្ឆេទក្នុងព័ត៌មានលម្អិត (កាលបរិច្ឆេទនៃការលក់បញ្ចុះតម្លៃពិសេស និងគូប៉ុង) គឺតាមម៉ោងភ្នំពេញ។ ...: natural enough? |
| `admin.banners.unnamed` | Admin > Banners: the name of a banner that has no title, in the list, the move arrows, the edit form and the delete question (optional banner title) | ផ្ទាំង #{{ id }} (e.g. ផ្ទាំង #5 for "Banner #5"; the same word ផ្ទាំង as the rest of the banner page): natural enough? |
| `admin.audit.action.system.catalog_reset`, `admin.audit.systemActor` | Admin audit log: the line written when the catalog is reset by the `shop:fresh-catalog` command, and "System" as the one who did it | បានកំណត់បញ្ជីផលិតផលឡើងវិញ ("Catalog reset"): natural enough? ប្រព័ន្ធ (System) is the word already used in the audit area filter |
| The 27 new products (`scott-shop-api/database/data/fresh_catalog_products.php`) | Shop and admin: Khmer names, descriptions and specs of the products added by `shop:fresh-catalog` (fix them there before running the command, or later in Admin > Products) | Product words such as ទូរសព្ទឆ្លាតវៃ, កុំព្យូទ័រយួរដៃ, អាវយឺតកប្បាស, ខ្សែកប្រាក់រាងផ្កាឈូក, កំភ្លោក (water hyacinth), ដែកចាក់ពុម្ព (die-cast metal), វិញ្ញាណកញ្ជ្រោង (fox spirit), តុកតុក (tuk-tuk), សម្ភារៈ (material, also for clothing), and sizes like 15 ឆ្នាំឡើងទៅ (15+): natural enough? Brand names stay in English letters |
| `nav.suggestions`, `nav.allResults` | The list under the search box while typing | ផលិតផល {{ count }} សម្រាប់ "…"; មើលលទ្ធផលទាំងអស់ |
| `auth.showPassword`, `auth.hidePassword`, `auth.passwordHint` | The eye button in password boxes (screen readers), and the password rule | បង្ហាញ/លាក់ពាក្យសម្ងាត់; យ៉ាងតិច ៨ តួ... |
| `product.chooseMissing` | Product page: the button while an option is missing ("Please choose: Size") | សូមជ្រើសរើស៖ {{ options }} |
| `product.priceMayBeOld` | Product page: a flash sale ended, but the new price could not load | ការបញ្ចុះតម្លៃបានបញ្ចប់ ប៉ុន្តែយើងមិនអាចផ្ទុកតម្លៃថ្មីបានទេ។ តម្លៃដែលបង្ហាញអាចជាតម្លៃចាស់។ តម្លៃត្រឹមត្រូវមាននៅក្នុងកន្ត្រក និងពេលបង់ប្រាក់។ |
| `catalog.sortBest`, `catalog.tryCategories`, `catalog.tryPopular` | Product list: the "Best match" sorting, and the two titles when nothing was found | ត្រូវនឹងការស្វែងរកបំផុត (is there a shorter way?); រកមើលតាមប្រភេទទំនិញ; អ្នកអាចចូលចិត្តផលិតផលទាំងនេះ |
| `orders.buyAgain`, `orders.buyAgainDone`, `orders.buyAgainNone` | An old order: the "Buy again" button and its messages | ទិញម្តងទៀត; បានដាក់ក្នុងកន្ត្រករបស់អ្នក តាមតម្លៃថ្ងៃនេះ |
| `help.*` | The three help pages: /faq, /returns and /privacy. Please read them completely, the Khmer AND what they promise | (whole pages) |
| `help.returns.policy.*`, `help.returns.before.*`, `help.returns.refund.text` | /returns | "គោលការណ៍ប្រគល់ទំនិញ" (return policy); must be clear that a request is not yet accepted, and that only online payments wait for the refund |
| `help.privacy.choices.text`, `help.privacy.browser.text`, `help.privacy.public.*` | /privacy | "បិទដំណើរការគណនី" (deactivate, NOT delete, an account); "ច្បាប់ចម្លងនៃម៉ឺនុយហាង" (a copy of the shop menu); "ឈ្មោះខ្លី" (short form of the name) |
| `help.faq.pay.text`, `help.faq.points.text` | /faq | "ទំព័រទូទាត់ប្រាក់" (checkout) and "ដកចេញវិញ" (points taken back). Spelling: the help pages use ម្ដង / ម្ដេច, other pages also have ម្តង |
| `checkout.totalChange.*`, and `checkout.total_changed`, `checkout.refresh_page` in `scott-shop-api/lang/km/shop.php` | Checkout: the total changed while the customer was on the page, and they must agree to the new one (QA BUG-01) | តម្លៃសរុប...បានផ្លាស់ប្តូរ; យល់ព្រម {{ now }} ("Agree to $21.50"): natural enough? |
| `admin.flash.percentMax`, and `flash_sale.percent_too_big`, `flash_sale.makes_free`, `flash_sale.price_too_low` in `scott-shop-api/lang/km/shop.php` | Admin: a price or discount that would make a product free during a flash sale is refused (QA BUG-02) | ...ត្រូវតែតិចជាង 100; ...នឹងក្លាយជាឥតគិតថ្លៃ (would be free): natural enough? |
