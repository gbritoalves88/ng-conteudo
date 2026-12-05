import {Component,signal} from '@angular/core';
@Component({selector:'app-services',standalone:true,templateUrl:'./services.html',styleUrl:'./services.scss'})
export class ServicesComponent{
protected expanded=signal<number|null>(null);
protected readonly services=[
{number:'01',title:'Vídeos avulsos',description:'Vídeos para apresentar sua empresa, produtos ou serviços.',detail:'Da ideia à entrega: desenvolvemos o roteiro, organizamos a gravação e fazemos a edição para você publicar nas suas redes.'},
{number:'02',title:'Social media',description:'Planejamento e produção de conteúdo para suas redes sociais.',detail:'Pensamos na comunicação da sua marca, planejamos os temas e produzimos conteúdos para manter suas redes ativas e alinhadas aos seus objetivos.'},
{number:'03',title:'Edição de vídeos',description:'Você grava. A gente transforma o material em um vídeo pronto.',detail:'Recebemos seus arquivos, entendemos a proposta e cuidamos dos cortes, ritmo, trilha, textos e finalização.'},
{number:'04',title:'Storymaker',description:'Os melhores momentos do seu evento, compartilhados em tempo real.',detail:'Acompanhamos seu evento, registramos os momentos importantes e publicamos stories. Depois, você também recebe um vídeo com os destaques.'},
{number:'05',title:'Criação de conteúdo',description:'Uma boa história para transformar seus materiais em divulgação.',detail:'Criamos roteiro e narrativa a partir das suas fotos e vídeos, editando tudo em um conteúdo pensado para comunicar sua marca.'}
];
protected toggle(index:number):void{this.expanded.update(value=>value===index?null:index)}
}