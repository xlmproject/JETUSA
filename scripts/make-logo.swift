import AppKit
import CoreGraphics

let size = 512
let image = NSImage(size: NSSize(width: size, height: size))
image.lockFocus()

let navy = NSColor(srgbRed: 0.027, green: 0.067, blue: 0.122, alpha: 1)
navy.setFill()
NSBezierPath(rect: NSRect(x: 0, y: 0, width: size, height: size)).fill()

let rim = NSBezierPath(ovalIn: NSRect(x: 20, y: 20, width: 472, height: 472))
NSColor(srgbRed: 0.88, green: 0.024, blue: 0, alpha: 1).setFill()
rim.fill()

let disc = NSBezierPath(ovalIn: NSRect(x: 36, y: 36, width: 440, height: 440))
NSColor(srgbRed: 0.04, green: 0.11, blue: 0.21, alpha: 1).setFill()
disc.fill()

NSGraphicsContext.current?.saveGraphicsState()
disc.addClip()

func stripe(_ y: CGFloat, _ h: CGFloat, red: Bool) {
    let color = red
        ? NSColor(srgbRed: 0.698, green: 0.133, blue: 0.203, alpha: 1)
        : NSColor(srgbRed: 0.97, green: 0.97, blue: 0.96, alpha: 1)
    color.setFill()
    NSBezierPath(rect: NSRect(x: 108, y: y, width: 296, height: h)).fill()
}

var y: CGFloat = 292
for i in 0..<7 {
    stripe(y, 16, red: i % 2 == 0)
    y -= 16
}
NSColor(srgbRed: 0.114, green: 0.247, blue: 0.545, alpha: 1).setFill()
NSBezierPath(rect: NSRect(x: 108, y: 196, width: 128, height: 96)).fill()
NSColor.white.setFill()
for row in 0..<4 {
    for col in 0..<6 {
        let cx = 120 + CGFloat(col) * 20
        let cy = 276 - CGFloat(row) * 22
        NSBezierPath(ovalIn: NSRect(x: cx, y: cy, width: 6, height: 6)).fill()
    }
}

NSGraphicsContext.current?.restoreGraphicsState()

let title = "JETUSA" as NSString
let titleFont = NSFont(name: "Impact", size: 64) ?? NSFont.boldSystemFont(ofSize: 64)
let titleAttr: [NSAttributedString.Key: Any] = [
    .font: titleFont,
    .foregroundColor: NSColor(srgbRed: 0.97, green: 0.97, blue: 0.96, alpha: 1),
    .kern: 3
]
let titleSize = title.size(withAttributes: titleAttr)
title.draw(at: NSPoint(x: (CGFloat(size) - titleSize.width) / 2, y: 78), withAttributes: titleAttr)

let sub = "STELLAR ASSET" as NSString
let subFont = NSFont(name: "Impact", size: 16) ?? NSFont.boldSystemFont(ofSize: 16)
let subAttr: [NSAttributedString.Key: Any] = [
    .font: subFont,
    .foregroundColor: NSColor(srgbRed: 0.88, green: 0.024, blue: 0, alpha: 1),
    .kern: 2
]
let subSize = sub.size(withAttributes: subAttr)
sub.draw(at: NSPoint(x: (CGFloat(size) - subSize.width) / 2, y: 56), withAttributes: subAttr)

image.unlockFocus()

guard let tiff = image.tiffRepresentation,
      let rep = NSBitmapImageRep(data: tiff),
      let png = rep.representation(using: .png, properties: [:]) else {
    fputs("png encode failed\n", stderr)
    exit(1)
}
let url = URL(fileURLWithPath: CommandLine.arguments[1])
try png.write(to: url)
print(url.path)
