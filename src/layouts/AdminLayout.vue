<template>
  <div>
    <SidebarAndHeader>
      <router-view />
    </SidebarAndHeader>
  </div>
</template>

<script setup>
defineOptions({
  name: "AdminLayout",
});

import SidebarAndHeader from "../components/layout/SidebarAndHeader.vue";
</script>
