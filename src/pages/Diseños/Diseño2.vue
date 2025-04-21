<template>
    <section class="card">
            <article class="card-item">
              <div class="card-content">
                <figure class="card-picture">
                  <img src="https://elchapuzasinformatico.com/wp-content/uploads/2020/04/Gigabyte-Aorus-K1.jpg" alt="">
                </figure>

                <div class="card-texts">
                  <h2 class="card-title">Frontend</h2>
                  <p class="card-paragraph">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consectetur ut natus dolores accusamus iusto provident autem qui aspernatur quas, debitis maiores illum facere. Adipisci pariatur minus magni illo ea nostrum?
                  </p>
                </div>
              </div>
            </article>

            <article class="card-item">
              <div class="card-content">
                <figure class="card-picture">
                  <img src="https://elchapuzasinformatico.com/wp-content/uploads/2020/04/Gigabyte-Aorus-K1.jpg" alt="">
                </figure>

                <div class="card-texts">
                  <h2 class="card-title">Backend</h2>
                  <p class="card-paragraph">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consectetur ut natus dolores accusamus iusto provident autem qui aspernatur quas, debitis maiores illum facere. Adipisci pariatur minus magni illo ea nostrum?
                  </p>
                </div>
              </div>
            </article>

            <article class="card-item">
              <div class="card-content">
                <figure class="card-picture">
                  <img src="https://elchapuzasinformatico.com/wp-content/uploads/2020/04/Gigabyte-Aorus-K1.jpg" alt="">
                </figure>

                <div class="card-texts">
                  <h2 class="card-title">Diseño UI</h2>
                  <p class="card-paragraph">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consectetur ut natus dolores accusamus iusto provident autem qui aspernatur quas, debitis maiores illum facere. Adipisci pariatur minus magni illo ea nostrum?
                  </p>
                </div>
              </div>
            </article>
          </section>
</template>

<script>
</script>

<style scoped>
.card {
  width: 90%;
  margin: 0 auto;
  padding: 60 0;
  max-width: 1200px;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  gap: 3.5em;
  flex-wrap: wrap;
}

.card-item {
  padding-bottom: 3em;
  flex-basis: 280px;
  max-width: 450px;
  flex-grow: 1;
}

.card-content,
.card-picture {
  width: 90%;
  margin: 0 auto;
}


.card-picture {
  width: 100%;
  background: cornflowerblue;
  position: relative;
  bottom: 2em;
}

.card-title {
  margin-bottom: 1em;
}
</style>