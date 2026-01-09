from flask import Blueprint
from flask import render_template


###
# Objeto blueprint
###
admin_bp = Blueprint('admin_bp', __name__,
    template_folder='templates',
    static_folder='static')


# Desc: Rota padrão da aplicação
# Entrada: Null
# Saída: XXX
@admin_bp.route('/')
def inicial():
    return render_template('admin/index.html')


