// Mock API layer. Replace these methods with fetch/axios calls when a backend is available.
const wait = (ms = 350) => new Promise(resolve => setTimeout(resolve, ms))
export const studentApi = {
  async fetchStudents() {
    await wait()
    return null // null means keep the locally persisted/seeded records
  },
  async saveAttendance(records) {
    await wait(450)
    return records
  }
}
