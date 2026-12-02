import 'package:flutter/material.dart';
import 'package:geolocator/geolocator.dart';
import 'services/gps_service.dart';
import 'services/api_service.dart';
import 'models/location_data.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'GPS Tracker',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
        useMaterial3: true,
      ),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatefulWidget {
  const HomePage({Key? key}) : super(key: key);

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  final GPSService _gpsService = GPSService();
  final APIService _apiService = APIService();
  LocationData? _currentLocation;
  bool _isTracking = false;
  String _statusMessage = 'Iniciando...';

  @override
  void initState() {
    super.initState();
    _initializeGPS();
  }

  Future<void> _initializeGPS() async {
    final isServiceEnabled = await _gpsService.isLocationServiceEnabled();
    if (!isServiceEnabled) {
      setState(() {
        _statusMessage = 'GPS desactivado. Por favor actívalo.';
      });
      return;
    }

    final hasPermission = await _gpsService.requestLocationPermission();
    if (!hasPermission) {
      setState(() {
        _statusMessage = 'Permiso de ubicación rechazado.';
      });
      return;
    }

    setState(() {
      _statusMessage = 'GPS listo. Presiona "Iniciar Rastreo"';
    });
  }

  Future<void> _startTracking() async {
    setState(() {
      _isTracking = true;
      _statusMessage = 'Rastreando...';
    });

    try {
      final position = await _gpsService.getCurrentPosition();
      if (position != null) {
        setState(() {
          _currentLocation = LocationData.fromPosition(position);
        });

        final sent = await _apiService.sendLocationToServer(position);
        setState(() {
          _statusMessage = sent ? 'Ubicación enviada ✓' : 'Error al enviar';
        });
      }
    } catch (e) {
      setState(() {
        _statusMessage = 'Error: $e';
      });
    }
  }

  void _startContinuousTracking() async {
    if (_isTracking) {
      setState(() {
        _isTracking = false;
        _statusMessage = 'Rastreo detenido';
      });
      return;
    }

    setState(() {
      _isTracking = true;
      _statusMessage = 'Rastreando continuamente...';
    });

    _gpsService.getPositionStream().listen((Position position) {
      setState(() {
        _currentLocation = LocationData.fromPosition(position);
      });
      _apiService.sendLocationToServer(position);
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('GPS Tracker'),
        centerTitle: true,
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.start,
          children: [
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Estado: $_statusMessage',
                      style: Theme.of(context).textTheme.bodyLarge,
                    ),
                    const SizedBox(height: 16),
                    if (_currentLocation != null) ...[
                      Text(
                        'Latitud: ${_currentLocation!.latitude.toStringAsFixed(6)}',
                        style: Theme.of(context).textTheme.bodyMedium,
                      ),
                      Text(
                        'Longitud: ${_currentLocation!.longitude.toStringAsFixed(6)}',
                        style: Theme.of(context).textTheme.bodyMedium,
                      ),
                      Text(
                        'Precisión: ${_currentLocation!.accuracy.toStringAsFixed(2)}m',
                        style: Theme.of(context).textTheme.bodyMedium,
                      ),
                      Text(
                        'Altitud: ${_currentLocation!.altitude.toStringAsFixed(2)}m',
                        style: Theme.of(context).textTheme.bodyMedium,
                      ),
                      Text(
                        'Hora: ${_currentLocation!.timestamp.toString()}',
                        style: Theme.of(context).textTheme.bodySmall,
                      ),
                    ] else
                      Text(
                        'Sin ubicación',
                        style: Theme.of(context).textTheme.bodyMedium,
                      ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 24),
            ElevatedButton.icon(
              onPressed: _startTracking,
              icon: const Icon(Icons.location_on),
              label: const Text('Obtener Ubicación Actual'),
              style: ElevatedButton.styleFrom(
                minimumSize: const Size.fromHeight(50),
              ),
            ),
            const SizedBox(height: 12),
            ElevatedButton.icon(
              onPressed: _startContinuousTracking,
              icon: Icon(_isTracking ? Icons.stop : Icons.play_arrow),
              label: Text(_isTracking ? 'Detener Rastreo' : 'Iniciar Rastreo Continuo'),
              style: ElevatedButton.styleFrom(
                minimumSize: const Size.fromHeight(50),
                backgroundColor: _isTracking ? Colors.red : Colors.green,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
