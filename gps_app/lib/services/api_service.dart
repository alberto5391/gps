import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:geolocator/geolocator.dart';

class APIService {
  static final APIService _instance = APIService._internal();
  static const String baseURL = 'http://localhost:3000';

  factory APIService() {
    return _instance;
  }

  APIService._internal();

  Future<bool> sendLocationToServer(Position position) async {
    try {
      final response = await http.post(
        Uri.parse('$baseURL/api/location'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'latitude': position.latitude,
          'longitude': position.longitude,
          'accuracy': position.accuracy,
          'altitude': position.altitude,
          'timestamp': DateTime.now().toIso8601String(),
        }),
      );

      return response.statusCode == 200 || response.statusCode == 201;
    } catch (e) {
      print('Error sending location: $e');
      return false;
    }
  }

  Future<List<dynamic>> getLocationHistory() async {
    try {
      final response = await http.get(
        Uri.parse('$baseURL/api/locations'),
        headers: {'Content-Type': 'application/json'},
      );

      if (response.statusCode == 200) {
        return jsonDecode(response.body);
      }
      return [];
    } catch (e) {
      print('Error fetching history: $e');
      return [];
    }
  }
}
