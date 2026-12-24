# Outlined text outside the browser

Goal: large text that reads on any background without a card behind it. Draw the outline first and the fill on top, so the letters keep their shape.

## UIKit and SwiftUI

`NSAttributedString` can fill and stroke together if the [stroke width is negative](https://developer.apple.com/library/archive/qa/qa1531/_index.html). At heavy widths it eats into the letters and leaves spikes on sharp corners. Draw twice instead:

```swift
import UIKit

final class OutlinedLabel: UILabel {
    var outline: CGFloat = 5 { didSet { setNeedsDisplay() } }
    var outlineColor: UIColor = .black { didSet { setNeedsDisplay() } }

    override func drawText(in rect: CGRect) {
        guard let c = UIGraphicsGetCurrentContext() else { return }
        let inner = rect.insetBy(dx: outline, dy: outline)
        let fill = textColor
        c.setLineJoin(.round)
        c.setLineWidth(outline * 2)          // half of it ends up under the fill
        c.setTextDrawingMode(.stroke)
        textColor = outlineColor
        super.drawText(in: inner)
        c.setTextDrawingMode(.fill)
        textColor = fill
        super.drawText(in: inner)
    }

    override var intrinsicContentSize: CGSize {
        let s = super.intrinsicContentSize
        return CGSize(width: s.width + outline * 2, height: s.height + outline * 2)
    }
}
```

In SwiftUI, wrap the label in a `UIViewRepresentable`. Give the label an accessibility label if the number needs a unit to make sense.

Checked by compiling for Mac Catalyst and looking at the rendered image, not on a phone.

## Godot

[`LabelSettings`](https://docs.godotengine.org/en/stable/classes/class_labelsettings.html) has the outline built in:

```gdscript
var s := LabelSettings.new()
s.font_size = 64
s.font_color = Color.WHITE
s.outline_size = 16
s.outline_color = Color("10243a")
$Score.label_settings = s
```

These settings take priority over the theme. `DisplayServer.get_display_safe_area()` gives the [area not covered by notches](https://docs.godotengine.org/en/stable/classes/class_displayserver.html), measured on the physical screen, so convert it before placing controls.

Checked by running the properties in Godot 4.7 without a window. The look was not checked.

## Everywhere

- Outline about a tenth of the text height, as a starting point. Add a little letter spacing so outlines do not merge.
- Outline and fill need strong contrast with each other. Then one of them always stands out from the scene.
- Under about 18 px an outline fills in the letters. Use a solid shape behind small text, or make the text bigger.
