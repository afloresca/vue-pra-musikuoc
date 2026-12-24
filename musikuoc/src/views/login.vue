<script setup>
</script>
<template>
  <div class="login">
    <h1>Login</h1>
    <form class="login__form">
      <input type="text" placeholder="Username" />
      <input type="password" placeholder="Password" />
      <button class="btn" type="submit">Logging in</button>
    </form>
  </div>
</template>

<style scoped> 
.login {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60%;
  gap: 8px;
}

.login__form {
  display: grid;
  place-items: center;
  gap: 16px;
  width: 100%;
  max-width: 280px;
}
</style>