<template>
    <div class="container">
                <h1>Home</h1>
                <p>Welcome to the home page! Please have a look around.</p>
                <div id="carouselExampleCaptions" class="carousel slide">
                    <div class="carousel-indicators">
                        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
                        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
                    </div>
                    <div class="carousel-inner">
                        <div class="carousel-item active">
                        <img src="/operahouse.jpg" class="d-block w-100" alt="Opera House">
                        <div class="carousel-caption d-none d-md-block">
                            <h5>The Sydney Opera House (NSW)</h5>
                            <p>This fantastic landmark is one of the most recognisable buildings in the world. With world class atmosphere and music</p>
                        </div>
                        </div>
                        <div class="carousel-item">
                        <img src="/12apostles.jpg" class="d-block w-100" alt="12 Apostles">
                        <div class="carousel-caption d-none d-md-block">
                            <h5>The Twelve Apostles (Victoria)</h5>
                            <p>This stunning natural formation consists of twelve limestone stacks rising from the Southern Ocean off the coast of Victoria.</p>
                        </div>
                        </div>
                        <div class="carousel-item">
                        <img src="/portAuther.jpg" class="d-block w-100" alt="Port Arthur">
                        <div class="carousel-caption d-none d-md-block">
                            <h5>Port Arthur (Tasmania)</h5>
                            <p>This historic site offers a glimpse into Australia's penal past with its well-preserved convict buildings and guided tours.</p>
                        </div>
                        </div>
                    </div>
                    <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Previous</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Next</span>
                    </button>
                </div>
    </div>
</template>


<script>
    export default {
        name: 'Home',
}
</script>

<style scoped>
    .container {
        min-height: 80vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    .carousel {
        width: 60%;
    }

    .carousel-item img {
        height: 40vh;
        object-fit: cover;
        object-position: center;
    }

    .carousel-caption h5,
    .carousel-caption p {
        color: white !important;
    }
</style>
