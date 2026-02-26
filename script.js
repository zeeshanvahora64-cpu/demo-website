// bikeManagement.js

// Class to manage bikes
class Bike {
    constructor(id, model, price, available) {
        this.id = id;
        this.model = model;
        this.price = price;
        this.available = available;
    }
}

class BikeManagement {
    constructor() {
        this.bikes = [];
    }

    addBike(bike) {
        this.bikes.push(bike);
    }

    filterBikes(available) {
        return this.bikes.filter(bike => bike.available === available);
    }

    adminOperations() {
        // Implement admin operations like removing or updating bike details
    }
}

// Example Usage
const bikeManagement = new BikeManagement();
bikeManagement.addBike(new Bike(1, 'Yamaha FZ', 7000, true));
bikeManagement.addBike(new Bike(2, 'Honda CBR', 8000, false));

// Filtering available bikes:
const availableBikes = bikeManagement.filterBikes(true);
console.log('Available Bikes:', availableBikes);