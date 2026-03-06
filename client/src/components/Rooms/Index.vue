<template> 
  <div>
    <h2>Get all rooms</h2>

    <p>
      <button @click="logout">Logout</button>
    </p>

    <h4>จำนวน room {{ rooms.length }}</h4>

    <p>
      <button @click="navigateTo('/room/create')">
        สร้าง room
      </button>
    </p>
    
    <div v-for="room in rooms" :key="room.id">

      <p>id: {{ room.id }}</p>
      <p>roomNumber: {{ room.roomNumber }}</p>
      <p>type: {{ room.type }}</p>
      <p>price: {{ room.price }}</p>
      <p>status: {{ room.status }}</p>
      <p>description: {{ room.description }}</p>

      <p>
        <button @click="navigateTo('/room/' + room.id)">
          ดู room
        </button>

        <button @click="navigateTo('/room/edit/' + room.id)">
          แก้ไข room
        </button>

        <button @click="deleteRoom(room)">
          ลบข้อมูล
        </button>
      </p>

      <hr>

    </div>

  </div>
</template>

<script>

import RoomsService from '../../services/RoomsService'

export default {

  data () {
    return {
      rooms: []
    }
  },

  async created () {

    this.rooms = (await RoomsService.index()).data

  },

  methods: {

    logout () {

      this.$store.dispatch('setToken', null)
      this.$store.dispatch('setBlog', null)

      this.$router.push({
        name: 'login'
      })

    },

    navigateTo (route) {

      this.$router.push(route)

    },

    async deleteRoom (room) {

      let result = confirm("Want to delete?")

      if (result) {

        try {

          await RoomsService.delete(room)

          this.refreshData()

        } catch (err) {

          console.log(err)

        }

      }

    },

    async refreshData () {

      this.rooms = (await RoomsService.index()).data

    }

  }

}

</script>

<style scoped>
</style>