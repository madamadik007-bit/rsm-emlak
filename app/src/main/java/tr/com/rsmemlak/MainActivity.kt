package tr.com.rsmemlak

import android.content.ActivityNotFoundException
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.view.Gravity
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.browser.customtabs.CustomTabColorSchemeParams
import androidx.browser.customtabs.CustomTabsIntent

class MainActivity : ComponentActivity() {
    private val liveUrl = Uri.parse("https://rsm-emlak.hsnata007.workers.dev/")

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setPadding(32, 72, 32, 72)
            setBackgroundColor(Color.rgb(247, 249, 251))
        }
        val title = TextView(this).apply {
            text = "RSM Emlak"
            textSize = 30f
            setTextColor(Color.rgb(19, 54, 80))
            gravity = Gravity.CENTER
        }
        val subtitle = TextView(this).apply {
            text = "Evrak ve sözleşmeler"
            textSize = 17f
            gravity = Gravity.CENTER
            setPadding(0, 12, 0, 30)
        }
        val open = Button(this).apply {
            text = "Programı aç"
            setOnClickListener { openProgram() }
        }
        root.addView(title)
        root.addView(subtitle)
        root.addView(open)
        setContentView(root)
        if (savedInstanceState == null) openProgram()
    }

    private fun openProgram() {
        try {
            val colors = CustomTabColorSchemeParams.Builder()
                .setToolbarColor(Color.rgb(19, 54, 80))
                .build()
            CustomTabsIntent.Builder()
                .setDefaultColorSchemeParams(colors)
                .setShowTitle(true)
                .build()
                .launchUrl(this, liveUrl)
        } catch (e: ActivityNotFoundException) {
            try {
                startActivity(Intent(Intent.ACTION_VIEW, liveUrl))
            } catch (ex: ActivityNotFoundException) {
                Toast.makeText(this, "Bir internet tarayıcısı yükleyin.", Toast.LENGTH_LONG).show()
            }
        }
    }
}
