const persona = {
  nombre: "Mirta",
  edad: 30,
  ciudad: "Buenos Aires"
};

for (const propiedad in persona) {
  console.log(`${propiedad}: ${persona[propiedad as keyof typeof persona]}`);
}
