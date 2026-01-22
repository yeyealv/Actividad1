const app = Vue.createApp({

  data() {
    return {
      nombre: '',
      edad: '',
      escuela: 'Universidad Tecnologica de Leon (UTL)',
      iniciado: false,
      mostrarResultado: false,
      respuestas: [],
      puntaje: 0,
      resultado: '',
      imagenResultado: '',
      textoAlt: '',

      preguntas: [
        {
          texto: '¿Cómo estudias normalmente?',
          opciones: [
            { texto: 'Dejo todo al final', puntos: 1 },
            { texto: 'Estudio con tiempo', puntos: 3 },
            { texto: 'Estudio cada día, cada tema', puntos: 4 },
            { texto: 'No estudio y que Dios me guíe', puntos: -2 }
          ]
        },
        {
          texto: '¿Cuál es tu materia preferida actualmente?',
          opciones: [
            { texto: 'Ciencias / Matemáticas', puntos: 1 },
            { texto: 'Lenguaje / Historia / Sociales', puntos: 1 },
            { texto: 'Educación Física / Arte / Música', puntos: 1 },
            { texto: 'Ninguna de las anteriores', puntos: 1 }
          ]
        },
         {
          texto: '¿Cuándo sueles hacer tus tareas escolares?',
          opciones: [
            { texto: 'En cuanto llego a casa para terminar rápido.', puntos: 1 },
            { texto: 'En el comedor o sala con más gente alrededor..', puntos: 1 },
            { texto: 'En mi cama o tirado en el suelo..', puntos: 1 },
            { texto: 'D) En la escuela o en el transporte.', puntos: 1 }
          ]
        },
        {
          texto: '¿Dónde haces la tarea normalmente?',
          opciones: [
            { texto: 'A) En un escritorio o mesa de estudio tranquila..', puntos: 1 },
            { texto: 'Después de descansar un rato o merendar.', puntos: 1 },
            { texto: 'Por la noche, antes de dormir.', puntos: 1 },
            { texto: 'El fin de semana o poco antes de la entrega.', puntos: 1 }
          ]
        },
        {
          texto: '¿Cómo entregas tus tareas?',
          opciones: [
            { texto: 'A veces tarde', puntos: 1 },
            { texto: 'Siempre a tiempo', puntos: 3 },
            { texto: 'No entrego', puntos: -1 }
          ]
        }
      ]
    }
  },

  methods: {

    iniciarTest() {
      this.iniciado = true
    },

    calcularResultado() {
      this.puntaje = this.respuestas.reduce(
        (total, valor) => total + Number(valor), 0
      )

      if (this.puntaje <= 3) {
        this.resultado = `${this.nombre}, eres un estudiante relajado o todoo mono`
        this.imagenResultado = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2qBWq0G4U_rQx97EUMuaqXjIHmvr1lOU-iA&s'
        this.textoAlt = 'Estudiante relajado'
      } 
      else if (this.puntaje <= 6) {
        this.resultado = `${this.nombre}, eres un estudiante promedio ni tan tan bajale de ego`
        this.imagenResultado = 'https://img.freepik.com/foto-gratis/hombre-mono-haciendo-trato_1368-7115.jpg?semt=ais_hybrid&w=740&q=80'
        this.textoAlt = 'Estudiante promedio'
      } 
      else {
        this.resultado = `${this.nombre}, eres un estudiante responsable o como dicen matadito`
        this.imagenResultado = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaIW83iB9aRY9oGsaUHCa3QCPLriSojklmeQ&s'
        this.textoAlt = 'Estudiante responsable'
      }

      this.mostrarResultado = true
    }

  }

})

app.mount('#app')
