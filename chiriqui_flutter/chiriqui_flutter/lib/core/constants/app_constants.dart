import 'dart:io' show Platform;
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter_dotenv/flutter_dotenv.dart';

class AppConstants {
  static String get apiBaseUrl {
    final fromEnv = dotenv.env['API_BASE_URL'];
    if (fromEnv != null && fromEnv.isNotEmpty) return fromEnv;
    if (kIsWeb) return 'http://localhost/api/v1';
    if (Platform.isAndroid) return 'http://10.0.2.2/api/v1';
    return 'http://127.0.0.1/api/v1';
  }

  /// Origin base URL used to resolve relative asset paths like `/images/routes/...`
  static String get apiOrigin {
    final uri = Uri.tryParse(apiBaseUrl);
    if (uri != null && uri.hasScheme && uri.host.isNotEmpty) {
      final portPart = uri.hasPort ? ':${uri.port}' : '';
      return '${uri.scheme}://${uri.host}$portPart';
    }
    if (kIsWeb) return 'http://localhost';
    if (Platform.isAndroid) return 'http://10.0.2.2';
    return 'http://127.0.0.1';
  }

  static String? resolveImageUrl(String? rawUrl) {
    if (rawUrl == null || rawUrl.isEmpty) return null;
    if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
      return rawUrl;
    }
    if (rawUrl.startsWith('/')) {
      return '$apiOrigin$rawUrl';
    }
    return '$apiOrigin/$rawUrl';
  }

  /// OpenStreetMap / CARTO Voyager raster tiles — 100% free, no API Key needed
  static const String tileLayerUrl =
      'https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png';

  static const double defaultMapZoom = 13.0;
  static const double pricePerPerson = 30.0;
}
