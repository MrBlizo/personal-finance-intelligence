// The look of the net-worth card, shared with the Windows app: soft colour
// fields behind every screen, and the lime cookie and pink flower shapes
// on the hero cards.
import 'dart:math' as math;

import 'package:flutter/material.dart';

import 'theme.dart';

/// Soft lavender, cyan, pink and lime fields behind the whole app.
class Backdrop extends StatelessWidget {
  const Backdrop({super.key, required this.child});

  /// The app content shown over the colour fields.
  final Widget child;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final acc = theme.extension<AccentColors>()!;
    final dark = theme.brightness == Brightness.dark;
    return CustomPaint(
      painter: _Fields(
        base: theme.colorScheme.surface,
        fields: [
          (const Alignment(-1, -1), acc.lavenderContainer, dark ? .14 : .85),
          (const Alignment(1, -1), acc.cyanContainer, dark ? .06 : .30),
          (const Alignment(1, 1), acc.pinkContainer, dark ? .08 : .40),
          (const Alignment(-1, 1), acc.limeContainer, dark ? .06 : .30),
        ],
      ),
      child: child,
    );
  }
}

class _Fields extends CustomPainter {
  _Fields({required this.base, required this.fields});
  final Color base;
  final List<(Alignment, Color, double)> fields;

  @override
  void paint(Canvas canvas, Size size) {
    final rect = Offset.zero & size;
    canvas.drawRect(rect, Paint()..color = base);
    final r = size.longestSide * .62;
    for (final (at, color, strength) in fields) {
      final c = at.withinRect(rect);
      canvas.drawRect(
        rect,
        Paint()
          ..shader = RadialGradient(colors: [
            color.withValues(alpha: strength),
            color.withValues(alpha: 0),
          ]).createShader(Rect.fromCircle(center: c, radius: r)),
      );
    }
  }

  @override
  bool shouldRepaint(_Fields old) => old.base != base || old.fields != fields;
}

/// The lime cookie (top end corner) and pink flower (bottom) of the hero
/// card, drawn behind its content.
class HeroShapes extends StatelessWidget {
  const HeroShapes({super.key, required this.child});

  /// The hero content shown over the shapes.
  final Widget child;

  @override
  Widget build(BuildContext context) {
    final acc = context.accents;
    final rtl = Directionality.of(context) == TextDirection.rtl;
    return CustomPaint(
      painter: _Shapes(lime: acc.limeContainer, pink: acc.pinkContainer, rtl: rtl),
      child: child,
    );
  }
}

class _Shapes extends CustomPainter {
  _Shapes({required this.lime, required this.pink, required this.rtl});
  final Color lime;
  final Color pink;
  final bool rtl;

  /// A closed wavy outline: ``lobes`` bumps of relative ``depth``.
  static Path blob(Offset c, double r, int lobes, double depth, double turn) {
    final path = Path();
    const steps = 160;
    for (var i = 0; i <= steps; i++) {
      final a = 2 * math.pi * i / steps;
      final k = r * (1 + depth * math.cos(lobes * a + turn));
      final p = c + Offset(math.cos(a) * k, math.sin(a) * k);
      i == 0 ? path.moveTo(p.dx, p.dy) : path.lineTo(p.dx, p.dy);
    }
    return path..close();
  }

  @override
  void paint(Canvas canvas, Size size) {
    final r = math.min(size.shortestSide * .55, 120.0);
    final x = rtl ? -r * .05 : size.width + r * .05;
    canvas.drawPath(blob(Offset(x, -r * .1), r, 9, .07, .3), Paint()..color = lime);
    final f = r * .32;
    final fx = rtl ? size.width * .28 : size.width * .72;
    canvas.drawPath(blob(Offset(fx, size.height + f * .35), f, 6, .16, 0),
        Paint()..color = pink);
  }

  @override
  bool shouldRepaint(_Shapes old) =>
      old.lime != lime || old.pink != pink || old.rtl != rtl;
}
