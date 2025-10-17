export class ExampleService {
  constructor() {}

  getData() {
    // Método para obtener datos
    return ['data1', 'data2', 'data3'];
  }

  saveData(data: any) {
    // Método para guardar datos
    console.log('Data saved:', data);
  }
}