import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProdutoService } from '../../servicos/produto.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cadastro-produto',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './cadastro-produto.component.html',
  styleUrl: './cadastro-produto.component.css'
})
export class CadastroProdutoComponent implements OnInit {
  produto: any = { produto: '', descricao: '', foto: '', preco: null };

  // LISTA DE IMAGENS: Coloque aqui o nome exato das fotos que você tem na pasta assets!
  imagensDisponiveis: string[] = [
    'jogo1.PNG',
    'jogo2.PNG',
    'jogo3jpg',
    'logo.png'
  ];

  constructor(
    private produtoService: ProdutoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.produtoService.obterProdutoPorId(Number(id)).subscribe((dados) => {
        this.produto = dados;
      });
    }
  }

  salvarProduto(): void {
    if (this.produto.id) {
      this.produtoService.atualizarProduto(this.produto.id, this.produto).subscribe(() => {
        alert("Produto atualizado com sucesso!");
        this.router.navigate(['/painel-principal']);
      });
    } else {
      this.produtoService.adicionarProduto(this.produto).subscribe(() => {
        alert("Produto cadastrado com sucesso!");
        this.router.navigate(['/painel-principal']);
      });
    }
  }
}
