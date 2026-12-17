package by.tuhovichi.app

import android.app.Activity
import android.app.Dialog
import android.os.Bundle
import android.graphics.Color
import android.graphics.BitmapFactory
import java.net.URL
import java.io.File
import java.io.FileOutputStream
import java.net.URLConnection
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.content.Intent
import android.net.Uri
import android.view.Gravity
import android.view.View
import android.widget.*
import android.text.Editable
import android.text.TextWatcher

class MainActivity : Activity() {
    private val bg = Color.rgb(12, 25, 21)
    private val panel = Color.rgb(24, 43, 35)
    private val gold = Color.rgb(220, 183, 111)
    private val cream = Color.rgb(242, 236, 220)
    private lateinit var body: LinearLayout
    private lateinit var search: EditText
    private val pages = listOf("Главная", "История", "Галерея", "Память", "Сегодня", "Места", "Факты", "Источники")
    private val favorites = mutableSetOf<String>()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        favorites.addAll(getSharedPreferences("tuhovichi", MODE_PRIVATE).getStringSet("favorites", emptySet()) ?: emptySet())
        render("Главная")
    }
    private fun dp(v: Int) = (v * resources.displayMetrics.density).toInt()
    private fun shape(color: Int, radius: Int = 18) = GradientDrawable().apply { setColor(color); cornerRadius = dp(radius).toFloat() }
    private fun txt(value: String, size: Float, color: Int = cream, bold: Boolean = false) = TextView(this).apply {
        text = value; textSize = size; setTextColor(color)
        if (bold) typeface = Typeface.create("sans-serif", Typeface.BOLD)
        setLineSpacing(dp(3).toFloat(), 1.08f)
    }
    private fun column() = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setPadding(dp(18), dp(12), dp(18), dp(24)) }
    private fun render(page: String, query: String = "") {
        val root = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setBackgroundColor(bg) }
        val header = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setPadding(dp(20), dp(22), dp(20), dp(14)); background = shape(panel, 0) }
        header.addView(txt("ТУХОВИЧИ", 12f, gold, true))
        header.addView(txt("История, память и жизнь деревни", 21f, cream, true))
        header.addView(txt("Ляховичский район · Брестская область", 12f, 0xFFB7C2B8.toInt()))
        root.addView(header)
        val navScroll = HorizontalScrollView(this).apply { isHorizontalScrollBarEnabled = false }
        val nav = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; setPadding(dp(12), dp(9), dp(12), dp(9)) }
        pages.forEach { name ->
            val b = TextView(this).apply {
                text = name; textSize = 13f; setTextColor(if (name == page) bg else cream)
                setPadding(dp(14), dp(10), dp(14), dp(10)); background = shape(if (name == page) gold else panel, 24)
                setOnClickListener { render(name) }
            }
            val lp = LinearLayout.LayoutParams(-2, -2); lp.marginEnd = dp(7); nav.addView(b, lp)
        }
        navScroll.addView(nav); root.addView(navScroll)
        search = EditText(this).apply {
            hint = "Поиск по разделам"; setHintTextColor(0xFF9EAAA1.toInt()); setTextColor(cream); textSize = 14f; setSingleLine(true)
            setPadding(dp(15), dp(9), dp(15), dp(9)); background = shape(panel)
            setOnEditorActionListener { _, _, _ -> render(page, text.toString()); true }
        }
        val searchWrap = LinearLayout(this).apply { setPadding(dp(16), dp(4), dp(16), dp(8)); addView(search, LinearLayout.LayoutParams(-1, dp(48))) }
        root.addView(searchWrap)
        val scroll = ScrollView(this)
        body = column()
        if (page == "Избранное") showFavorites()
        else if (query.isNotBlank()) showSearch(query)
        else when (page) {
            "Главная" -> home(); "История" -> history(); "Галерея" -> gallery(); "Память" -> memory()
            "Сегодня" -> today(); "Места" -> places(); "Факты" -> facts(); "Источники" -> sources()
        }
        scroll.addView(body); root.addView(scroll, LinearLayout.LayoutParams(-1, 0, 1f))
        val bottom = LinearLayout(this).apply { setPadding(dp(14), dp(10), dp(14), dp(10)); gravity = Gravity.CENTER_VERTICAL; background = shape(panel, 0) }
        bottom.addView(txt("★ Избранное (${favorites.size})", 13f, gold).apply { setOnClickListener { render("Избранное") } })
        bottom.addView(txt("     О проекте", 13f, cream).apply { setOnClickListener { render("Источники") } })
        bottom.addView(txt("     Поделиться", 13f, cream).apply {
            setOnClickListener {
                val share = Intent(Intent.ACTION_SEND).apply {
                    type = "text/plain"
                    putExtra(Intent.EXTRA_SUBJECT, "Туховичи — история и память")
                    putExtra(Intent.EXTRA_TEXT, "Посмотри краеведческое приложение о деревне Туховичи: история, фотографии, памятные места и жизнь деревни.")
                }
                startActivity(Intent.createChooser(share, "Поделиться приложением"))
            }
        })
        root.addView(bottom); setContentView(root)
    }
    private fun title(t: String, sub: String = "") { body.addView(txt(t, 25f, gold, true)); if (sub.isNotBlank()) body.addView(txt(sub, 14f, 0xFFB7C2B8.toInt())); space(12) }
    private fun space(h: Int = 10) { body.addView(View(this), LinearLayout.LayoutParams(1, dp(h))) }
    private fun card(t: String, d: String, icon: String = "✦", key: String = t, action: (() -> Unit)? = null) {
        val box = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setPadding(dp(16), dp(15), dp(16), dp(15)); background = shape(panel); isClickable = true; isFocusable = true }
        val row = LinearLayout(this).apply { gravity = Gravity.CENTER_VERTICAL }
        row.addView(txt(icon, 22f, gold, true), LinearLayout.LayoutParams(dp(38), -2))
        row.addView(txt(t, 17f, cream, true), LinearLayout.LayoutParams(0, -2, 1f))
        val star = TextView(this).apply {
            text = if (favorites.contains(key)) "★" else "☆"; textSize = 23f; setTextColor(gold)
            setOnClickListener {
                if (favorites.contains(key)) favorites.remove(key) else favorites.add(key)
                getSharedPreferences("tuhovichi", MODE_PRIVATE).edit().putStringSet("favorites", favorites.toSet()).apply()
                text = if (favorites.contains(key)) "★" else "☆"
            }
        }
        row.addView(star); box.addView(row)
        val p = LinearLayout.LayoutParams(-1, -2); p.topMargin = dp(9); box.addView(txt(d, 14f, 0xFFD0D7CF.toInt()), p)
        if (action != null) box.setOnClickListener { action() }
        val lp = LinearLayout.LayoutParams(-1, -2); lp.bottomMargin = dp(10); body.addView(box, lp)
    }
    private fun home() {
        val hero = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL; setPadding(dp(20), dp(24), dp(20), dp(24))
            background = GradientDrawable(GradientDrawable.Orientation.TL_BR, intArrayOf(0xFF304C3B.toInt(), 0xFF172B22.toInt())).apply { cornerRadius = dp(22).toFloat() }
        }
        hero.addView(txt("МАЛАЯ РОДИНА", 11f, gold, true)); hero.addView(txt("Туховичи", 34f, cream, true))
        hero.addView(txt("Место, где живёт память поколений.", 16f)); hero.addView(txt("Цифровой краеведческий проект о деревне в Ляховичском районе Беларуси.", 13f, 0xFFD0D7CF.toInt()))
        body.addView(hero); space(18); title("Откройте деревню", "Выберите интересующий раздел")
        card("История деревни", "Исторический обзор и вопросы, которые ещё предстоит подтвердить архивами.", "⌂") { render("История") }
        card("Фотогалерея", "Место для старых снимков, видов деревни и семейных фотографий.", "▧") { render("Галерея") }
        card("Память о войне", "Военные события и мемориальная память.", "✧") { render("Память") }
        card("Туховичи сегодня", "Современная жизнь, люди и традиции.", "⌂") { render("Сегодня") }
        card("Места и карта", "Ориентиры и поиск деревни на карте.", "⌖") { render("Места") }
        card("Интересные факты", "Краеведческие детали и архивные заметки.", "❖") { render("Факты") }
        space(6); body.addView(txt("Важно: проект развивается. Там, где нет проверенного документа или подлинной фотографии, это прямо указано.", 12f, 0xFF9EAAA1.toInt()))
    }
    private fun history() {
        title("История Туховичей", "Краеведческий очерк · подтверждённые сведения и вопросы")
        card("Деревня и её окрестности", "Туховичи — деревня Островского сельсовета Ляховичского района Брестской области. В справочных материалах отмечено расположение у реки Щара. Население по переписи 2019 года — 719 человек.", "⌖")
        card("Архивный след: сельсовет", "В архивном каталоге есть фонд Туховичского сельского Совета народных депутатов и исполкома за 1945–1981 годы. В документах можно искать сведения о жителях, земле, хозяйстве и местной инфраструктуре.", "▤") {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://fond-vopis-sprava.com/en/zga-baranovichi?page=4")))
        }
        card("Колхоз «Ленинский путь»", "В каталоге указан отдельный фонд колхоза «Ленинский путь» в Туховичах за 1950–1979 годы. Это потенциальный источник для восстановления послевоенной истории деревни.", "▤") {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://fond-vopis-sprava.com/en/zga-baranovichi?page=4")))
        }
        card("Масленица 2016 года", "7 марта 2016 года в Туховичах прошёл праздник Масленицы. Начался он у придорожного креста, затем участники направились к местному дому культуры. В публикации сообщается примерно о 400 жителях и гостях.", "◷") {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://hramik.cerkov.ru/2016-03-15/maslenica-v-derevne-tuxovichi/")))
        }
        card("Что ещё предстоит выяснить", "Точную дату первого письменного упоминания, происхождение названия, историю усадеб и владельцев, развитие школы и местных учреждений нужно подтверждать архивами и краеведческими изданиями. Непроверенные версии не выдаём за факты.", "!")
    }

    private fun photoCard(caption: String, url: String) {
        val box = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(10), dp(10), dp(10), dp(10))
            background = shape(panel)
        }
        val image = ImageView(this).apply {
            adjustViewBounds = true
            scaleType = ImageView.ScaleType.CENTER_CROP
            minimumHeight = dp(170)
            setBackgroundColor(0xFF1A3026.toInt())
        }
        box.addView(image, LinearLayout.LayoutParams(-1, dp(205)))
        val label = txt(caption, 14f, cream, true)
        val lp = LinearLayout.LayoutParams(-1, -2); lp.topMargin = dp(8)
        box.addView(label, lp)
        val source = txt("Источник: «Ляховичи православные», фотоотчёт о Масленице в Туховичах, 07.03.2016", 11f, 0xFFB7C2B8.toInt())
        val sp = LinearLayout.LayoutParams(-1, -2); sp.topMargin = dp(4); box.addView(source, sp)
        box.setOnClickListener { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://hramik.cerkov.ru/2016-03-15/maslenica-v-derevne-tuxovichi/"))) }
        image.setOnClickListener {
            val dialog = Dialog(this)
            val full = ImageView(this).apply {
                setImageDrawable(image.drawable)
                scaleType = ImageView.ScaleType.FIT_CENTER
                setBackgroundColor(Color.BLACK)
                setOnClickListener { dialog.dismiss() }
            }
            dialog.setContentView(full)
            dialog.show()
            dialog.window?.setBackgroundDrawableResource(android.R.color.black)
            dialog.window?.setLayout(-1, -1)
        }
        val item = LinearLayout.LayoutParams(-1, -2); item.bottomMargin = dp(12); body.addView(box, item)
        Thread {
            try {
                val cacheFile = File(cacheDir, "tuhovichi_" + url.substringAfterLast("/"))
                if (!cacheFile.exists() || cacheFile.length() == 0L) {
                    val connection: URLConnection = URL(url).openConnection()
                    connection.connectTimeout = 10000
                    connection.readTimeout = 15000
                    connection.getInputStream().use { input ->
                        FileOutputStream(cacheFile).use { output -> input.copyTo(output) }
                    }
                }
                val bitmap = BitmapFactory.decodeFile(cacheFile.absolutePath)
                if (bitmap != null) runOnUiThread { image.setImageBitmap(bitmap) }
                else throw IllegalStateException("Invalid image")
            } catch (_: Exception) {
                runOnUiThread { label.text = "$caption\\n(фото не загрузилось — откройте источник)" }
            }
        }.start()
    }
    private fun gallery() {
        title("Фотогалерея", "Настоящие фотографии из жизни Туховичей")
        body.addView(txt("Подборка с праздника Масленицы 7 марта 2016 года в Туховичах. На снимках — придорожный крест, местный дом культуры, выступления и жители деревни.", 14f))
        space(10)
        photoCard("Молебен у придорожного креста в Туховичах", "https://hramik.cerkov.ru/files/2016/05/P3070053.jpg")
        photoCard("Праздничная встреча возле дома культуры", "https://hramik.cerkov.ru/files/2016/05/P3070116.jpg")
        photoCard("Игры и гуляния на улице", "https://hramik.cerkov.ru/files/2016/05/P3070111.jpg")
        photoCard("Праздничная программа в доме культуры", "https://hramik.cerkov.ru/files/2016/05/P3070103.jpg")
        photoCard("Выступление детского ансамбля", "https://hramik.cerkov.ru/files/2016/05/P3070100.jpg")
        photoCard("Детские выступления на сцене", "https://hramik.cerkov.ru/files/2016/05/P3070083.jpg")
        photoCard("Народное песнопение", "https://hramik.cerkov.ru/files/2016/05/P3070078.jpg")
        photoCard("Выступление гостей праздника", "https://hramik.cerkov.ru/files/2016/05/P3070073.jpg")
        card("Открыть оригинальный фотоотчёт", "Все фотографии и описание события опубликованы на сайте «Ляховичи православные». Нажмите, чтобы перейти к первоисточнику.", "↗") {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://hramik.cerkov.ru/2016-03-15/maslenica-v-derevne-tuxovichi/")))
        }
        card("Семейный архив", "Для старых семейных снимков нужны подписи и разрешение владельцев фотографий.", "▧")
    }
    private fun memory() {
        title("Память о войне", "Мемориальные места и сохранение имён")
        card("Братская могила партизан", "В базе «Помните нас» есть отдельная запись о братской могиле партизан на деревенском кладбище в Туховичах. Она зарегистрирована 22 августа 2009 года; в карточке размещены общий вид, фотография памятника и снимок перечня фамилий. Имена следует сверять с оригиналом списка.", "✧") {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://www.pomnite-nas.ru/mshow.php?s_OID=4537")))
        }
        card("Мемориальная фотография", "В карточке памятного места опубликованы три снимка: общий вид, памятник и перечень фамилий. Ссылка ведёт прямо на запись о Туховичах.", "▧") {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://www.pomnite-nas.ru/mshow.php?s_OID=4537")))
        }
        card("Семейная память", "Сохраните письма, фотографии, наградные документы и воспоминания о военном времени. Для каждой истории укажите автора, дату записи и источник.", "＋")
        card("Правило раздела", "Не публикуем непроверенные имена, даты и версии событий как установленные факты. Если данные расходятся, показываем это отдельно.", "!")
    }

    private fun today() {
        title("Туховичи сегодня", "Живая деревня и её люди")
        card("Люди", "Истории жителей, семейные традиции, воспоминания земляков и тех, кто уехал, но продолжает считать Туховичи родным местом.", "♙")
        card("Повседневная жизнь", "Улицы, дома, хозяйство, природа, праздники и обычные моменты деревенской жизни.", "⌂")
        card("Молодёжь и будущее", "Идеи, инициативы и способы сохранить связь поколений.", "✦")
        card("Добавить историю", "Для публикации нужны текст, примерная дата и согласие автора на размещение.")
    }
    private fun places() {
        title("Места и карта", "Откройте деревню и её памятные точки")
        card("Туховичи на карте", "Открыть карту деревни. Поиск покажет населённый пункт и доступные картографические отметки.", "⌖") {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://www.google.com/maps/search/?api=1&query=Туховичи+Ляховичский+район+Беларусь")))
        }
        card("Братская могила партизан", "В картографических справочниках мемориал указан в Туховичах, на улице Никулиной. Точное положение лучше сверить на месте.", "✧") {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://yandex.by/maps/?text=Братская%20могила%20партизан%20Туховичи%20улица%20Никулиной")))
        }
        card("Придорожный крест", "В фотоотчёте о Масленице 2016 года описано молебное пение у придорожного креста в Туховичах. Снимок этого события есть в галерее.", "✝") {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://hramik.cerkov.ru/2016-03-15/maslenica-v-derevne-tuxovichi/")))
        }
        card("Местный дом культуры", "В публикации 2016 года описано праздничное мероприятие в местном доме культуры. Современный адрес и режим работы нужно уточнять у учреждения.", "⌂")
        card("Природа и окрестности", "Туховичи расположены в Ляховичском районе. Добавим отдельные природные маршруты, когда будут подтверждены названия и координаты.", "♧")
    }

    private fun facts() {
        title("Интересные факты", "Короткие заметки о малой родине")
        card("Полесский край", "Туховичи находятся в Брестской области — регионе с богатой культурой, сельскими традициями и особым природным ландшафтом.", "❖")
        card("Архивы хранят повседневность", "Документы сельсовета и колхоза могут рассказать о школе, дорогах, хозяйстве и обычной жизни жителей.", "▤")
        card("История складывается из голосов", "Семейные фотографии и воспоминания старожилов помогают восстановить детали местной истории.", "♙")
        card("Факт или версия?", "Каждая заметка должна иметь источник. Если подтверждения пока нет, она обозначается как версия.", "!")
    }
    private fun sources() {
        title("Источники и о проекте", "Ссылки на материалы, использованные в приложении")
        card("Архивные фонды Барановичского архива", "Каталог содержит фонд Туховичского сельсовета (1945–1981) и колхоза «Ленинский путь» (1950–1979).", "▤") {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://fond-vopis-sprava.com/en/zga-baranovichi?page=4")))
        }
        card("Фотоотчёт «Масленица в деревне Туховичи»", "Публикация от 15 марта 2016 года: описание праздника и оригинальные фотографии. Фотографии в галерее сопровождаются ссылкой на этот источник.", "▧") {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://hramik.cerkov.ru/2016-03-15/maslenica-v-derevne-tuxovichi/")))
        }
        card("База памятных мест «Помните нас»", "Запись о братской могиле партизан в Туховичах, включая фотографии памятника и перечня фамилий.", "✧") {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://www.pomnite-nas.ru/mshow.php?s_OID=4537")))
        }
        card("Справка о деревне", "Справочная статья о Туховичах: принадлежность к Островскому сельсовету, география и демографические сведения. Использовать как отправную точку, а не как замену архивному источнику.", "ⓘ") {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://ru.wikipedia.org/wiki/Туховичи_(Ляховичский_район)")))
        }
        card("Как устроен проект", "Основные тексты работают офлайн. Фотографии загружаются из интернета; для их просмотра нужно подключение. Избранное хранится на устройстве.", "ⓘ")
        card("Как помочь проекту", "Передайте старые фотографии, документы, подписи к снимкам и воспоминания. Для публикации личных фотографий нужно согласие владельцев и изображённых людей.", "＋")
    }

    private fun showSearch(q: String) {
        title("Результаты поиска", "Запрос: $q")
        val data = listOf("История" to "история архив сельсовет колхоз масленица река щара население", "Галерея" to "фото снимки старые семейный архив масленица", "Память" to "война партизаны могила обелиск мемориал фамилии", "Сегодня" to "люди жители традиции жизнь дом культуры", "Места" to "карта адрес место природа крест памятник")
        val matches = data.filter { it.first.contains(q, true) || it.second.contains(q, true) }
        if (matches.isEmpty()) body.addView(txt("Ничего не найдено. Попробуйте другое слово.", 15f))
        matches.forEach { (name, desc) -> card(name, "Открыть раздел: $desc", "⌕") { render(name) } }
    }
    private fun showFavorites() {
        title("Избранное", "Сохранённые карточки на этом устройстве")
        if (favorites.isEmpty()) body.addView(txt("Пока пусто. Нажимайте ☆ на карточках, чтобы сохранить их здесь.", 15f))
        favorites.forEach { card(it, "Сохранено в избранном.", "★") }
    }
}
