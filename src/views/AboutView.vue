<template>
  <!-- Page Header -->
  <header class="masthead" style="background-image: url('img/about-bg.jpg')">
    <div class="overlay"></div>
    <div class="container">
      <div class="row">
        <div class="col-lg-8 col-md-10 mx-auto">
          <div class="page-heading">
            <h1>About Me</h1>
            <span class="subheading">This is what I do.</span>
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <div class="container">
    <div class="row">
      <div class="col-lg-8 col-md-10 mx-auto">
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Saepe nostrum ullam eveniet pariatur voluptates
          odit, fuga atque ea nobis sit soluta odio, adipisci quas excepturi maxime quae totam ducimus consectetur?</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius praesentium recusandae illo eaque architecto
          error, repellendus iusto reprehenderit, doloribus, minus sunt. Numquam at quae voluptatum in officia voluptas
          voluptatibus, minus!</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aut consequuntur magnam, excepturi aliquid ex
          itaque esse est vero natus quae optio aperiam soluta voluptatibus corporis atque iste neque sit tempora!</p>
      </div>
      <div class="about">
        <h1>Search Person</h1>
        <input type="text" v-model="search" placeholder="search..."/>
        <div v-for="(name, index) in resultSearch" :key="index">
          -{{ name }}
        </div>
        <button @click="handleClick">Stop</button>
      </div>
    </div>
  </div>
  <hr>
</template>

<script>
import { computed, ref, watch, watchEffect } from 'vue'

export default {
  name: 'AboutView',
  setup() {
    const search = ref('');
    const names = ref([
      'Mamang Panci', 'Iben Kaki Kaki', 'Ono Oli', 'Jamal Galon', 'Egi Gas', 'Rahmat Casing', 'Mas Wok Conter', 'Pablo Es Batu', 'Ujang Tape', 'Putri Bumbu Jadi'
    ]);

    // change data with watch and watchEffect
    const stop = watch(search, () => {
      console.log('fungsi watch berjalan');
    });

    const stopEffect = watchEffect(() => {
      console.log('fungsi watchEffect berjalan', search.value);
    });

    const resultSearch = computed(() => {
      return names.value.filter((name) => name.includes(search.value))
    });

    const handleClick = () => {
      stop(),
        stopEffect()
    };

    return { names, search, resultSearch, handleClick }
  }
};
</script>
