using ApiLogin.Model;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ApiLogin.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoginController : ControllerBase
    {
        private readonly ApiLoginDbContext _context;

        public LoginController(ApiLoginDbContext context)
        {
            _context = context;
        }

        [HttpPost("Login")]
        public async Task<IActionResult> Login([FromBody] UsuarioViewModel usuario)
        {
            if (string.IsNullOrWhiteSpace(usuario.Contrasenia) || string.IsNullOrWhiteSpace(usuario.Email))
            {
                return BadRequest(new { message = "El email y la contraseña son requeridos" });
            }

            var us = await _context.Usuario.AsNoTracking().FirstOrDefaultAsync(u => u.Email == usuario.Email);
            if (us == null)
            {
                return Unauthorized(new { message = "Credenciales Iválidas" });
            }
            if (usuario.Contrasenia != us.Contrasenia)
            {
                return Unauthorized(new { message = "Credenciales Iválidas" });
            }

            return Ok(new
            {
                id = us.Id,
                nombres = us.Nombres,
                email = us.Email,
            });
        }
    }
}
