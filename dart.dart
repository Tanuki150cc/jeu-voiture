import 'dart:convert';
import 'package:flutter/material.json'; // ou services.dart pour rootBundle

class CarSelectionScreen extends StatefulWidget {
  @override
  _CarSelectionScreenState createState() => _CarSelectionScreenState();
}

class _CarSelectionScreenState extends State<CarSelectionScreen> {
  List<dynamic> cars = [];
  String? selectedCarId;

  @override
  void initState() {
    super.initState();
    loadCarData();
  }

  // Chargement simulé ou depuis les assets
  Future<void> loadCarData() async {
    // Exemple de données JSON brutes chargées
    final String response = '[{"id":"1","name":"Model S","brand":"Tesla","price":"89 990 €"},{"id":"2","name":"Taycan","brand":"Porsche","price":"95 000 €"}]';
    setState(() {
      cars = json.decode(response);
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text("Sélectionnez votre véhicule")),
      body: ListView.builder(
        itemCount: cars.length,
        itemBuilder: (context, index) {
          final car = cars[index];
          final isSelected = selectedCarId == car['id'];

          return GestureDetector(
            onTap: () {
              setState(() {
                selectedCarId = car['id'];
              });
            },
            child: Container(
              margin: EdgeInsets.all(8.0),
              padding: EdgeInsets.all(16.0),
              decoration: BoxDecoration(
                border: Border.all(
                  color: isSelected ? Colors.blue : Colors.grey.shade300,
                  width: isSelected ? 2.0 : 1.0,
                ),
                borderRadius: BorderRadius.circular(8.0),
                color: isSelected ? Colors.blue.withOpacity(0.05) : Colors.white,
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(car['brand'], style: TextStyle(fontWeight: FontWeight.bold)),
                      Text(car['name'], style: TextStyle(fontSize: 18)),
                    ],
                  ),
                  Text(car['price'], style: TextStyle(color: Colors.green, fontWeight: FontWeight.bold)),
                ],
              ),
            ),
          );
        },
      ),
      bottomNavigationBar: Padding(
        padding: const EdgeInsets.all(16.0),
        child: ElevatedButton(
          onPressed: selectedCarId == null ? null : () {
            // Action lors de la validation du choix
            print("Voiture sélectionnée : $selectedCarId");
          },
          child: Text("Valider la sélection"),
        ),
      ),
    );
  }
}