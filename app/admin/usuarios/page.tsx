"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/use-toast";
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  UserPlus, 
  UserCheck, 
  UserX,
  CheckCircle,
  XCircle
} from "lucide-react";
import { users, User, UserRole } from "@/lib/users";

export default function UsuariosPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [usersList, setUsersList] = useState<User[]>(users);
  
  // Estado para o formulário de novo usuário
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "editor" as UserRole,
    active: true
  });

  // Filtrar usuários com base no termo de busca
  const filteredUsers = usersList.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Função para abrir o diálogo de edição
  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setNewUser({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role,
      active: user.active
    });
    setDialogOpen(true);
  };

  // Função para abrir o diálogo de novo usuário
  const handleNewUser = () => {
    setEditingUser(null);
    setNewUser({
      name: "",
      email: "",
      password: "",
      role: "editor",
      active: true
    });
    setDialogOpen(true);
  };

  // Função para salvar um usuário (novo ou editado)
  const handleSaveUser = () => {
    if (editingUser) {
      // Atualizar usuário existente
      const updatedUsers = usersList.map(user => 
        user.id === editingUser.id 
          ? { 
              ...user, 
              name: newUser.name,
              email: newUser.email,
              role: newUser.role,
              active: newUser.active,
              ...(newUser.password ? { password: newUser.password } : {}),
              updatedAt: new Date()
            } 
          : user
      );
      setUsersList(updatedUsers);
      toast({
        title: "Usuário atualizado",
        description: `O usuário ${newUser.name} foi atualizado com sucesso.`,
        duration: 3000,
      });
    } else {
      // Criar novo usuário
      const newId = (Math.max(...usersList.map(u => parseInt(u.id))) + 1).toString();
      const now = new Date();
      
      // Em um ambiente real, a senha seria criptografada aqui
      const createdUser: User = {
        id: newId,
        name: newUser.name,
        email: newUser.email,
        password: newUser.password, // Em produção, isso seria um hash
        role: newUser.role,
        active: newUser.active,
        createdAt: now,
        updatedAt: now
      };
      
      setUsersList([...usersList, createdUser]);
      toast({
        title: "Usuário criado",
        description: `O usuário ${newUser.name} foi criado com sucesso.`,
        duration: 3000,
      });
    }
    
    setDialogOpen(false);
  };

  // Função para excluir um usuário
  const handleDeleteUser = (userId: string) => {
    if (confirm("Tem certeza que deseja excluir este usuário?")) {
      const updatedUsers = usersList.filter(user => user.id !== userId);
      setUsersList(updatedUsers);
      toast({
        title: "Usuário excluído",
        description: "O usuário foi excluído com sucesso.",
        duration: 3000,
      });
    }
  };

  // Função para alternar o status ativo/inativo de um usuário
  const toggleUserStatus = (userId: string) => {
    const updatedUsers = usersList.map(user => 
      user.id === userId 
        ? { ...user, active: !user.active, updatedAt: new Date() } 
        : user
    );
    setUsersList(updatedUsers);
    
    const targetUser = updatedUsers.find(user => user.id === userId);
    toast({
      title: targetUser?.active ? "Usuário ativado" : "Usuário desativado",
      description: `O usuário ${targetUser?.name} foi ${targetUser?.active ? "ativado" : "desativado"} com sucesso.`,
      duration: 3000,
    });
  };

  // Função para obter a cor do badge de acordo com o papel
  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return "bg-red-500 hover:bg-red-600";
      case 'gerente':
        return "bg-purple-500 hover:bg-purple-600";
      case 'editor':
        return "bg-blue-500 hover:bg-blue-600";
      case 'leitor':
        return "bg-green-500 hover:bg-green-600";
      default:
        return "bg-gray-500 hover:bg-gray-600";
    }
  };

  // Função para traduzir o papel para português
  const translateRole = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return "Administrador";
      case 'gerente':
        return "Gerente";
      case 'editor':
        return "Editor";
      case 'leitor':
        return "Leitor";
      default:
        return role;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Gerenciamento de Usuários</h1>
        <Button onClick={handleNewUser}>
          <UserPlus className="mr-2 h-4 w-4" />
          Novo Usuário
        </Button>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            placeholder="Buscar usuários..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Nível de Acesso</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Último Acesso</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-4 text-gray-500">
                  Nenhum usuário encontrado
                </TableCell>
              </TableRow>
            ) : (
              filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Badge className={getRoleBadgeColor(user.role)}>
                      {translateRole(user.role)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {user.active ? (
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        <CheckCircle className="mr-1 h-3 w-3" />
                        Ativo
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                        <XCircle className="mr-1 h-3 w-3" />
                        Inativo
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    {user.lastLogin 
                      ? new Date(user.lastLogin).toLocaleDateString('pt-BR') 
                      : "Nunca acessou"}
                  </TableCell>
                  <TableCell className="text-right space-x-1">
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => handleEditUser(user)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => toggleUserStatus(user.id)}
                    >
                      {user.active ? (
                        <UserX className="h-4 w-4 text-red-500" />
                      ) : (
                        <UserCheck className="h-4 w-4 text-green-500" />
                      )}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => handleDeleteUser(user.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {editingUser ? "Editar Usuário" : "Novo Usuário"}
            </DialogTitle>
            <DialogDescription>
              {editingUser 
                ? "Edite as informações do usuário abaixo." 
                : "Preencha as informações para criar um novo usuário."}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <FormLabel>Nome</FormLabel>
              <Input 
                value={newUser.name} 
                onChange={(e) => setNewUser({...newUser, name: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <FormLabel>Email</FormLabel>
              <Input 
                type="email"
                value={newUser.email} 
                onChange={(e) => setNewUser({...newUser, email: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <FormLabel>
                {editingUser ? "Nova Senha (deixe em branco para manter a atual)" : "Senha"}
              </FormLabel>
              <Input 
                type="password"
                value={newUser.password} 
                onChange={(e) => setNewUser({...newUser, password: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <FormLabel>Nível de Acesso</FormLabel>
              <Select 
                value={newUser.role}
                onValueChange={(value: UserRole) => setNewUser({...newUser, role: value})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o nível de acesso" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Administrador</SelectItem>
                  <SelectItem value="gerente">Gerente</SelectItem>
                  <SelectItem value="editor">Editor</SelectItem>
                  <SelectItem value="leitor">Leitor</SelectItem>
                </SelectContent>
              </Select>
              <FormDescription>
                Define quais funcionalidades o usuário terá acesso.
              </FormDescription>
            </div>
            
            <div className="flex items-center space-x-2 pt-2">
              <Switch 
                id="user-active"
                checked={newUser.active}
                onCheckedChange={(checked) => setNewUser({...newUser, active: checked})}
              />
              <FormLabel htmlFor="user-active">Usuário ativo</FormLabel>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSaveUser}>
              {editingUser ? "Salvar Alterações" : "Criar Usuário"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}