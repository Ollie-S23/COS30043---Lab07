<template>
    <div class="container mt-4">
        <h1>Travel</h1>

        <div class="d-flex flex-column flex-lg-row align-items-lg-center mb-3 gap-3">
            <div class="d-flex align-items-center">
                <label for="sName" class="me-2">Name</label>
                <input type="text" id="sName" v-model="search.name" class="form-control" style="width: 160px;">
            </div>
            <div class="d-flex align-items-center">
                <label for="sCountry" class="me-2">Country</label>
                <input type="text" id="sCountry" v-model="search.country" class="form-control" style="width: 160px;">
            </div>
            <div class="d-flex align-items-center">
                <label for="sDesc" class="me-2">Description</label>
                <input type="text" id="sDesc" v-model="search.description" class="form-control" style="width: 200px;">
            </div>
        </div>

        <div class="mb-3">
            <label class="fw-bold me-3">Category</label>
            <div class="d-flex flex-column flex-lg-row gap-3">
                <div class="form-check">
                    <input class="form-check-input" type="radio" id="catAll" v-model="search.category" value="All">
                    <label class="form-check-label" for="catAll">All</label>
                </div>
                <div class="form-check">
                    <input class="form-check-input" type="radio" id="catLandmark" v-model="search.category" value="Landmark">
                    <label class="form-check-label" for="catLandmark">Landmark</label>
                </div>
                <div class="form-check">
                    <input class="form-check-input" type="radio" id="catNatural" v-model="search.category" value="Natural Wonder">
                    <label class="form-check-label" for="catNatural">Natural Wonder</label>
                </div>
                <div class="form-check">
                    <input class="form-check-input" type="radio" id="catHistoric" v-model="search.category" value="Historic Site">
                    <label class="form-check-label" for="catHistoric">Historic Site</label>
                </div>
            </div>
        </div>

        <div class="table-responsive">
            <table class="table table-striped table-hover">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Country</th>
                        <th>Description</th>
                        <th>Category</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="dest in filteredDestinations" :key="dest.name">
                        <td>{{ dest.name }}</td>
                        <td>{{ dest.country }}</td>
                        <td>{{ dest.description }}</td>
                        <td>{{ dest.category }}</td>
                    </tr>
                    <tr v-if="filteredDestinations.length === 0">
                        <td colspan="4" class="text-center">No matching destinations found.</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>


<script>
export default {
    name: 'Travel',
    data() {
        return {
            destinations: [],
            search: {
                name: '',
                country: '',
                description: '',
                category: 'All'
            }
        }
    },
    computed: {
        filteredDestinations() {
            return this.destinations.filter(dest => {
                const matchName = dest.name.toLowerCase().startsWith(this.search.name.toLowerCase());
                const matchCountry = dest.country.toLowerCase().startsWith(this.search.country.toLowerCase());
                const matchDesc = dest.description.toLowerCase().startsWith(this.search.description.toLowerCase());
                const matchCategory = this.search.category === 'All' || dest.category === this.search.category;
                return matchName && matchCountry && matchDesc && matchCategory;
            });
        }
    },
    methods: {
        loadDests() {
            fetch("/destinations.json")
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
