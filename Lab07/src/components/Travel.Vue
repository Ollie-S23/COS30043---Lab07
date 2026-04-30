<template>
    <div class="container mt-4">
        <h1 class="mb-4">Travel</h1>

        <div class="input-group mb-4">
            <input type="text" class="form-control" placeholder="Search destinations..." v-model="query">
        </div>

        <div v-if="filteredDestinations.length === 0" class="text-center text-muted py-5">
            No matching destinations found.
        </div>

        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            <div class="col" v-for="dest in filteredDestinations" :key="dest.name">
                <div class="card h-100 shadow-sm">
                    <div class="card-body">
                        <h5 class="card-title">{{ dest.name }}</h5>
                        <span class="badge bg-secondary mb-2">{{ dest.category }}</span>
                        <p class="card-text text-muted">{{ dest.description }}</p>
                    </div>
                    <div class="card-footer text-muted small">
                        {{ dest.country }}
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>


<script>
export default {
    name: 'Travel',
    data() {
        return {
            destinations: [],
            query: ''
        }
    },
    computed: {
        filteredDestinations() {
            const q = this.query.toLowerCase();
            if (!q) return this.destinations;
            return this.destinations.filter(dest =>
                dest.name.toLowerCase().includes(q) ||
                dest.country.toLowerCase().includes(q) ||
                dest.description.toLowerCase().includes(q) ||
                dest.category.toLowerCase().includes(q)
            );
        }
    },
    methods: {
        loadDests() {
            fetch("./destinations.json")
                .then(response => {
                    if (response.ok) return response.json();
                    throw new Error("Could not load destination data");
                })
                .then(data => {
                    this.destinations = data;
                })
                .catch(error => console.error("Error loading destination data:", error));
        }
    },
    mounted() {
        this.loadDests();
    }
}
</script>

<style scoped></style>
