/** P17 — Rich Text Editor | Asked at: Intuit, ServiceNow, VMware */
import { Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector:'app-p17-rich-text-editor', standalone:true, imports:[CommonModule],
  templateUrl:'./p17-rich-text-editor.component.html',
  styleUrls:['./p17-rich-text-editor.component.scss']
})
export class P17RichTextEditorComponent {
  @ViewChild('editor') editorRef!: ElementRef;
  words=0; chars=0; html=''; showHtml=false; isEmpty=true;
  colors=['#f0f4ff','#ef4444','#f59e0b','#10b981','#3b82f6','#a78bfa','#ec4899','#6b7280'];
  toolGroups=[
    {group:'format',items:[
      {cmd:'bold',icon:'B',title:'Bold',style:'font-weight:bold'},
      {cmd:'italic',icon:'I',title:'Italic',style:'font-style:italic'},
      {cmd:'underline',icon:'U',title:'Underline',style:'text-decoration:underline'},
      {cmd:'strikeThrough',icon:'S̶',title:'Strikethrough',style:''},
    ]},
    {group:'heading',items:[
      {cmd:'formatBlock',val:'h1',icon:'H1',title:'H1',style:''},
      {cmd:'formatBlock',val:'h2',icon:'H2',title:'H2',style:''},
      {cmd:'formatBlock',val:'p',icon:'¶',title:'Paragraph',style:''},
    ]},
    {group:'list',items:[
      {cmd:'insertUnorderedList',icon:'• —',title:'Bullet',style:''},
      {cmd:'insertOrderedList',icon:'1.',title:'Numbered',style:''},
    ]},
    {group:'align',items:[
      {cmd:'justifyLeft',icon:'⬅',title:'Left',style:''},
      {cmd:'justifyCenter',icon:'↔',title:'Center',style:''},
      {cmd:'justifyRight',icon:'➡',title:'Right',style:''},
    ]},
    {group:'history',items:[
      {cmd:'undo',icon:'↩',title:'Undo',style:''},
      {cmd:'redo',icon:'↪',title:'Redo',style:''},
    ]},
  ];

  exec(cmd:string, val:string|null=null):void {
    document.execCommand(cmd, false, val||undefined);
    this.editorRef?.nativeElement.focus();
  }

  updateStats():void {
    const text=this.editorRef?.nativeElement.innerText||'';
    this.words=text.trim()?text.trim().split(/\s+/).length:0;
    this.chars=text.length;
    this.isEmpty=!text.trim();
    this.html=this.editorRef?.nativeElement.innerHTML||'';
  }

  exportHTML():void {
    const blob=new Blob([`<!DOCTYPE html><html><body>${this.html}</body></html>`],{type:'text/html'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='document.html';a.click();
  }
}
