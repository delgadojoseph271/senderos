import 'package:flutter/material.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'core/router/app_router.dart';
import 'core/theme/app_theme.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  FlutterError.onError = (details) {
    FlutterError.presentError(details);
  };

  ErrorWidget.builder = (details) => const Center(
    child: Text('Error inesperado en la aplicación'),
  );

  try {
    await dotenv.load(fileName: '.env');
  } catch (_) {}

  runApp(const ProviderScope(child: RutasChiriguiApp()));
}

class RutasChiriguiApp extends StatelessWidget {
  const RutasChiriguiApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'Rutas de Chiriquí',
      theme: AppTheme.light,
      routerConfig: appRouter,
      debugShowCheckedModeBanner: false,
    );
  }
}
