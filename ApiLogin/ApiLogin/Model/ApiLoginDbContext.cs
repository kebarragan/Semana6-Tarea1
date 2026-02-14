
using Microsoft.EntityFrameworkCore;

namespace ApiLogin.Model
{
    public class ApiLoginDbContext : DbContext
    {
        public ApiLoginDbContext(DbContextOptions<ApiLoginDbContext> options) : base(options)
        {

        }

        public DbSet<UsuarioModel> Usuario { get; set; }
    }
}
