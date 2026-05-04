'use strict';

// prettier-ignore
// const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// const form = document.querySelector('.form');
// const containerWorkouts = document.querySelector('.workouts');
// const inputType = document.querySelector('.form__input--type');
// const inputDistance = document.querySelector('.form__input--distance');
// const inputDuration = document.querySelector('.form__input--duration');
// const inputCadence = document.querySelector('.form__input--cadence');
// const inputElevation = document.querySelector('.form__input--elevation');


/// without class
/*
/// make map and mapEvent public
let map , mapEvent;

if(navigator.geolocation){
// navigator.geolocation.getCurrentPosition(first function when the user give his location , and the secund function when the user dont give his location)
navigator.geolocation.getCurrentPosition(function(position){
    const {latitude , longitude} =position.coords;///خطوط الطول و خطوط العرض لعمل رابط للموقع
    // console.log(latitude , longitude);
    // const url = `https://www.google.com/maps/@${latitude},${longitude}?entry=ttu&g_ep=EgoyMDI1MDYxMS4wIKXMDSoASAFQAw%3D%3D`;
    const coords = [latitude , longitude];
    /// now we use the map therd library to disply the map
    /// use leaflet 
    /// L.map take the place that will diblay the map in it like <div id='map'></div>
    /// setViwe take the coords and the zoom that will be display the map in it
    map = L.map('map').setView(coords, 13);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    /// to add the marker when the user click on the map will use map.on()
    map.on('click',function(mapE){
        /// set mapE to MapEvent 
        mapEvent = mapE;
        /// show the form to user
        form.classList.remove('hidden');
        /// when the form showed focus on input
        inputDistance.focus();
        /// add the marker when user submit the form
        ///////////////////////////////////////////////
        ///////////////////////////////////////////////

        /// we take the lat and lng where the user click in the map
        // const {lat , lng}= mapEvent.latlng;
        /// make new marker to this new lat , lng
        /// inside popup this the option will add to popup window on marker
        /// and it inside the bindPopup
        // L.marker([lat ,lng]).addTo(map)
        // .bindPopup(L.popup({maxWidth:250,maxHeight:100,autoClose: false ,closeOnClick: false ,className:'running-popup'}).setContent('workOut'))
        // .openPopup();
    });
},function(){
    console.log('we can not get your position');
});
};


/// when form submit we add the marker
form.addEventListener('submit',function(e){
    e.preventDefault();
    /// clear all input 
    inputCadence.value = inputDistance.value = inputDuration.value = inputElevation.value = '';

    /// 1. we should make the map element public to catched here
    /// 2. we should make the mapEvent element public to catched here

    /// we take the lat and lng where the user click in the map
    const {lat , lng}= mapEvent.latlng;
    /// make new marker to this new lat , lng
    /// inside popup this the option will add to popup window on marker
    /// and it inside the bindPopup
    L.marker([lat ,lng]).addTo(map)
    .bindPopup(L.popup({maxWidth:250,maxHeight:100,autoClose: false ,closeOnClick: false ,className:'running-popup'}).setContent('workOut'))
    .openPopup();
    // form.classList.add('hidden');
});

/// when the user change the type from running to cycle
inputType.addEventListener('change' , function(){
    /// we take the inputCadence and inputElevation and catch ther perant and hide one and show the other one
    inputCadence.closest('.form__row').classList.toggle('form__row--hidden');
    inputElevation.closest('.form__row').classList.toggle('form__row--hidden');
});
*/
///////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const form = document.querySelector('.form');
const containerWorkouts = document.querySelector('.workouts');
const inputType = document.querySelector('.form__input--type');
const inputDistance = document.querySelector('.form__input--distance');
const inputDuration = document.querySelector('.form__input--duration');
const inputCadence = document.querySelector('.form__input--cadence');
const inputElevation = document.querySelector('.form__input--elevation');
const allWorkout = document.querySelector('.show__all__workout');
const reset = document.querySelector('.reset');
const sort = document.querySelector('.btn--sort');

/// refuctoer with classes

class Workout {
    // date = new Date();
    clicks = 0;
    constructor(distance , duration , coords ,date = new Date()){
        this.distance = distance;
        this.duration = duration;
        this.coords = coords;
        this.date = new Date(date);
        this.id = Date.now().toString() + Math.random().toString(16).slice(2, 6);
    }
    setDecription(){
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

        // Running on April 14
        this.decription = `${this.type[0].toUpperCase() + this.type.slice(1)} on ${months[this.date.getMonth()]} ${this.date.getDate()}`;
    }
    click(){
        this.clicks++;
    }
};

class Runing extends Workout {
    type = 'running';

    constructor(coords , distance , duration , cadens){
        super(distance , duration , coords);
        this.cadens = cadens;
        this.calcPace();
        this.setDecription();
    }
    calcPace(){
        this.pace = this.distance / this.duration; 
        return this.pace;
    }

};

class Cycle extends Workout {
    type = 'cycling';
    constructor(coords ,distance , duration  , evalutionGain){
        super(distance , duration , coords);
        this.evalutionGain = evalutionGain;
        this.calcSpeed();
        this.setDecription();
    }
    calcSpeed(){
        this.speed = this.distance / (this.duration * 60);
        return this.speed;
    }
};



class App {
    #map;
    #mapEvent;
    #mapZoomLevel = 13;
    #sort = false;
    #workout = [];
    #markers = [];
    #userLocation;
    constructor(){
        this.#getPosition();
        /// get workout from localstorge
        this.#getLocalstorge();
        /// handel events
        form.addEventListener('submit',this.#newOwrkout.bind(this));
        inputType.addEventListener('change' ,this.#toogleEvaluationFeld);
        containerWorkouts.addEventListener('click' , this.#moveToPopup.bind(this));
        allWorkout.addEventListener('click',this.#showAllWorkout.bind(this));
        reset.addEventListener('click', this.#reset);
        sort.addEventListener('click',this.#sortList.bind(this));
    }
    #getPosition(){
        if(navigator.geolocation){
            navigator.geolocation.getCurrentPosition(this.#loadMap.bind(this),function(){
                console.log('we can not get your position');
            });
        };
    }
    #loadMap(position){
        const {latitude , longitude} =position.coords;
        const coords = [latitude , longitude];
        this.#userLocation = [latitude , longitude];
        this.#map = L.map('map').setView(coords, this.#mapZoomLevel);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(this.#map);

        this.#map.on('click',this.#showForm.bind(this));

        /// render the marker from localstorge here becous the map has finsh loded here
        this.#workout.forEach(work => {
            this.#renderWorkoutMarker(work)
            this.#renderLine(work);
        });
    }
    #showForm(mapE){
        this.#mapEvent = mapE;
        form.classList.remove('hidden');
        inputDistance.focus();
    }
    #hideForm(){
        inputCadence.value = inputDistance.value = inputDuration.value = inputElevation.value = '';
        form.style.display = 'none'; 
        form.classList.add('hidden');
        setTimeout(()=>form.style.display = 'grid' , 1000);
    }
    #toogleEvaluationFeld(){
        inputCadence.closest('.form__row').classList.toggle('form__row--hidden');
        inputElevation.closest('.form__row').classList.toggle('form__row--hidden');
    }
    #newOwrkout(e){
        e.preventDefault();
        const isIsNumber = (...input) => input.every(el => Number.isFinite(el));
        const isIsBostiveNumber = (...input)=> input.every(el => el > 0);

        let workout =[];
        const {lat , lng}= this.#mapEvent.latlng;
        /// get data from form
        const type = inputType.value;
        const distance = +inputDistance.value;
        const duration = +inputDuration.value;

        /// check the type if running
        if(type === 'running'){
            const cadence = +inputCadence.value;
            /// check if data vald
            if(!isIsNumber(distance , duration , cadence) || !isIsBostiveNumber(distance , duration , cadence))
                return alert('input not vald');
            
            /// create workOut running
            workout = new Runing([lat ,lng] ,distance , duration ,cadence);
        }
        /// check the type if Cycling
        if(type === 'cycling'){
            const elevation = +inputElevation.value;
            /// check if data vald
            if(!isIsNumber(distance , duration , elevation) || !isIsBostiveNumber(distance , duration ))
                return alert('input not vald');
            workout = new Cycle([lat ,lng] ,distance , duration ,elevation);
        }
        /// add to workOut list
        this.#workout.push(workout);
        /// log it in map
        this.#renderWorkoutMarker(workout);
        /// render the line
        this.#renderLine(workout);
        /// log it in workout list
        this.#renderForm(workout , this.#sort);
        /// clear the input and hide the form
        this.#hideForm();
        /// store the workout to localstorge
        this.#setLocalstorge(this.#workout);
    }
    #renderWorkoutMarker(workout){
        const customIcon = L.icon({
            iconUrl: './logo.png',
            iconSize: [50, 50],
            iconAnchor: [16, 32],
            popupAnchor: [0, -32]
            });
        const marker = L.marker(workout.coords,{icon: customIcon}).addTo(this.#map)
        .bindPopup(L.popup({maxWidth:250,maxHeight:100,autoClose: false ,closeOnClick: false ,className:`${workout.type}-popup`}).setContent(`${workout.type === 'running'?'🏃‍♂️':'🚴‍♀️'} ${workout.decription}`))
        .openPopup();
        this.#markers.push(marker);
    }
    #renderLine(workout){
        L.polyline([this.#userLocation, workout.coords], {
            color: 'blue',
            weight: 3,
        }).addTo(this.#map);
    }
    #showAllWorkout(){
        this.#map.fitBounds(L.featureGroup(this.#markers).getBounds(),{padding:[30,30]});
    }
    #renderForm(work){
        if(Array.isArray(work)){
            const siblings = [...form.parentElement.children].filter(el => {
            if (el !== form) el.remove();
            });
            work.forEach(work => this.#newList(work));
        }else{
            this.#newList(work);
        }
    }
    #newList(work){

        let html = `
            <li class="workout workout--${work.type}" data-id="${work.id}">
                <h2 class="workout__title">${work.decription}</h2>
                <div class="workout__details">
                    <span class="workout__icon">${work.type === 'running'?'🏃‍♂️':'🚴‍♀️'}</span>
                    <span class="workout__value">${work.distance}</span>
                    <span class="workout__unit">km</span>
                </div>
                <div class="workout__details">
                    <span class="workout__icon">⏱</span>
                    <span class="workout__value">${work.duration}</span>
                    <span class="workout__unit">min</span>
                </div>  
        `;
        if(work.type === 'running'){
            html +=`
                <div class="workout__details">
                    <span class="workout__icon">⚡️</span>
                    <span class="workout__value">${work.pace.toFixed(1)}</span>
                    <span class="workout__unit">min/km</span>
                </div>
                <div class="workout__details">
                    <span class="workout__icon">🦶🏼</span>
                    <span class="workout__value">${work.cadens}</span>
                    <span class="workout__unit">spm</span>
                </div>
            </li>
            `;
        }

        if(work.type === 'cycling'){
            html +=`
                <div class="workout__details">
                    <span class="workout__icon">⚡️</span>
                    <span class="workout__value">${work.speed.toFixed(1)}</span>
                    <span class="workout__unit">km/h</span>
                </div>
                <div class="workout__details">
                    <span class="workout__icon">⛰</span>
                    <span class="workout__value">${work.evalutionGain}</span>
                    <span class="workout__unit">m</span>
                </div>
                </li>
                `;
        }
        form.insertAdjacentHTML('afterend',html);
    }
    #moveToPopup(e){
        const workout = e.target.closest('.workout');
        
        if(!workout) return;
        const workoutEl = this.#workout.find(work => work.id === workout.dataset.id);
        
        this.#map.setView(workoutEl.coords ,this.#mapZoomLevel , {animate: true , pan:{duration:1}} );
        
        workoutEl.click(); //becous the local storge behaveor
    }
    #setLocalstorge(workout){
        localStorage.setItem('workouts',JSON.stringify(workout));
    }
    #getLocalstorge(){
        const data = JSON.parse(localStorage.getItem('workouts'));
        if(!data) return;
        this.#workout = data.map(el=>{
            if(el.type === 'running'){
                return new Runing(el.coords , el.distance , el.duration , el.cadens , el.id , el.date);
            }
            if(el.type === 'cycling'){
                return new Cycle(el.coords , el.distance , el.duration , el.evalutionGain, el.id , el.date);
            }
        });
        // this.#workout = data;

        /// render just hte form here becouse the marker should rander after the map loded
        this.#workout.forEach(work => this.#renderForm(work));
    }
    #sortList(){
        let work;
        this.#sort = this.#sort === false ? true : false;
        if(this.#sort){
            work = this.#workout.slice().sort((a,b)=> b.distance - a.distance);
            this.#renderForm(work);
        }else{
            this.#renderForm(this.#workout);
        }
    }
    #reset(){
        localStorage.removeItem('workouts');
        location.reload();
    }
};
const app = new App();
