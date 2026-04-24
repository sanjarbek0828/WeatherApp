import axios from 'axios';
axios.get('https://wttr.in/Tashkent?format=j1').then(res => console.log(JSON.stringify(res.data).substring(0, 500)));
