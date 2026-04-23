<template>
    <div class="container">
        <h1>About</h1>
        <p>This website is a travel guide for exploring the beauty of Australia and overseas destinations.</p>
        <label for="firstname" class="form-label">First Name</label>
        <input type="text" class="form-control" id="firstname" v-model="firstname" required>
    
        <label for="lastname" class="form-label">Last Name</label>
        <input type="text" class="form-control" id="lastname" v-model="lastname" required>

        <p v-if="firstname.trim().length">Welcome {{ firstname }} {{ lastname }}</p>
        <div class="d-flex flex-column flex-lg-row gap-3">
            <div class="form-check">
                <input class="form-check-input" type="radio" name="location" v-model="checkLocations" value="Australia" id="australia">
                <label class="form-check-label" for="australia">Australia</label>
            </div>
            <div class="form-check">
                <input class="form-check-input" type="radio" name="location" v-model="checkLocations" value="Overseas" id="overseas">
                <label class="form-check-label" for="overseas">Overseas</label>
            </div>
        </div>
        <img class="col-12 col-md-6 col-lg-3 " v-if="checkLocations === 'Australia'" src="/australia.jpg" alt="Australia">
        <img class="col-sm-12 col-md-6 col-lg-3" v-if="checkLocations === 'Overseas'" src="/international.jpg" alt="Overseas">

        
    </div>
</template>
    

<script>
    export default {
        name: 'About',
        data() {
            return {
                firstname: '',
                lastname: '',
                loggedin: false,
                checkLocations: ''
            }
        }
    }
</script>

<style scoped>
    
</style>
