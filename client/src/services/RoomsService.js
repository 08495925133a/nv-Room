import Api from './Api'

export default {

  index () {
    return Api().get('rooms')
  },

  show (roomId) {
    return Api().get('room/' + roomId)
  },

  post (room) {
    return Api().post('room', room)
  },

  put (room) {
    return Api().put('room/' + room.id, room)
  },

  delete (room) {
    return Api().delete('room/' + room.id)
  }

}